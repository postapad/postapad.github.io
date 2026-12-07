// Build-time release data. Runs once per build (memoized); never called from the browser.
// Any failure resolves to null so the build still succeeds and pages show a link instead.
const REPO = 'postapad/postapad';
const API_URL =
  process.env.POSTAPAD_RELEASE_API_URL ?? `https://api.github.com/repos/${REPO}/releases/latest`;
const URL_PREFIX = `https://github.com/${REPO}/releases/`;
export const RELEASES_LATEST_URL = `https://github.com/${REPO}/releases/latest`;
export const RELEASES_ALL_URL = `https://github.com/${REPO}/releases`;

export const PLATFORMS = [
  { id: 'windows', label: 'Windows (64-bit)', re: /^Postapad-Setup-\d+\.\d+\.\d+\.exe$/ },
  { id: 'mac-arm64', label: 'macOS, Apple silicon', re: /^Postapad-\d+\.\d+\.\d+-mac-arm64\.dmg$/ },
  { id: 'mac-x64', label: 'macOS, Intel', re: /^Postapad-\d+\.\d+\.\d+-mac-x64\.dmg$/ },
  { id: 'linux-deb', label: 'Linux, Debian/Ubuntu (.deb)', re: /^Postapad-\d+\.\d+\.\d+-linux-amd64\.deb$/ },
  { id: 'linux-rpm', label: 'Linux, Fedora/RHEL (.rpm)', re: /^Postapad-\d+\.\d+\.\d+-linux-x86_64\.rpm$/ },
  { id: 'linux-appimage', label: 'Linux, other (AppImage)', re: /^Postapad-\d+\.\d+\.\d+-linux-x86_64\.AppImage$/ },
] as const;
const CHECKSUMS_RE = /^SHA256SUMS\.txt$/;

export interface ReleaseAsset {
  id: string;
  label: string;
  name: string;
  url: string;
  sizeMB: string;
}
export interface ReleaseInfo {
  version: string;
  date: string; // YYYY-MM-DD
  url: string;
  installers: ReleaseAsset[];
  checksumsUrl: string | null;
}

const okUrl = (u: unknown): u is string => typeof u === 'string' && u.startsWith(URL_PREFIX);
const okSize = (n: unknown): n is number => Number.isInteger(n) && (n as number) > 0;

/** Validate untrusted release JSON. Returns null when anything needed is wrong. */
export function parseRelease(raw: any): ReleaseInfo | null {
  if (!raw || typeof raw !== 'object') return null;
  if (typeof raw.tag_name !== 'string' || !/^v\d+\.\d+\.\d+$/.test(raw.tag_name)) return null;
  if (!okUrl(raw.html_url) || !Array.isArray(raw.assets)) return null;
  const date = typeof raw.published_at === 'string' ? raw.published_at.slice(0, 10) : '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const valid = raw.assets.filter(
    (a: any) => a && typeof a.name === 'string' && okUrl(a.browser_download_url) && okSize(a.size),
  );
  const installers: ReleaseAsset[] = [];
  for (const p of PLATFORMS) {
    const a = valid.find((x: any) => p.re.test(x.name));
    if (a) {
      installers.push({
        id: p.id,
        label: p.label,
        name: a.name,
        url: a.browser_download_url,
        sizeMB: (a.size / 1024 / 1024).toFixed(0),
      });
    }
  }
  if (installers.length === 0) return null;
  const sums = valid.find((x: any) => CHECKSUMS_RE.test(x.name));
  return {
    version: raw.tag_name.slice(1),
    date,
    url: raw.html_url,
    installers,
    checksumsUrl: sums ? sums.browser_download_url : null,
  };
}

async function load(): Promise<ReleaseInfo | null> {
  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(API_URL, { headers, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const info = parseRelease(await res.json());
    if (!info) throw new Error('unexpected release data');
    return info;
  } catch (e) {
    console.warn(`[release] Could not load release data (${(e as Error).message}); showing the Releases link instead.`);
    return null;
  }
}

let cached: Promise<ReleaseInfo | null> | undefined;
export function getLatestRelease(): Promise<ReleaseInfo | null> {
  return (cached ??= load());
}
