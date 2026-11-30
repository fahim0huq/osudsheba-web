/**
 * The APK in the newest GitHub release, whatever its file name, so each release can be named
 * after its version (OsudSheba-1.0.3.apk) and the website still serves the newest one.
 *
 * Public repo: the asset's normal download link.
 * Private repo (GITHUB_TOKEN set, read-only access to the repo): GitHub hands out a temporary
 * signed link for the file that expires within minutes, so the APK can only be fetched through
 * this website, after its download-pass check. Nobody can share a lasting link.
 *
 * GitHub allows 60 unsigned API calls per hour per address, so the release lookup is cached for
 * 10 minutes. If GitHub cannot be asked, the fixed link in NEXT_PUBLIC_ANDROID_DOWNLOAD_URL is
 * used (only useful while the repo is public).
 */
type Asset = { id?: number; name?: string; url?: string; browser_download_url?: string };
type Release = { assets?: Asset[] };
type Fetch = typeof fetch;

export function apkAsset(release: Release): Asset | null {
  return (
    (release.assets || []).find(
      (a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk') && a.browser_download_url?.startsWith('https://'),
    ) ?? null
  );
}

export function apkFromRelease(release: Release): string | null {
  return apkAsset(release)?.browser_download_url ?? null;
}

export async function latestApkUrl(
  fallback: string | undefined,
  env: { repo?: string; token?: string } = { repo: process.env.GITHUB_RELEASES_REPO, token: process.env.GITHUB_TOKEN },
  fetchFn: Fetch = fetch,
): Promise<string | null> {
  const repo = env.repo || 'fahim0huq/osudsheba-web';
  const auth: Record<string, string> = env.token ? { Authorization: `Bearer ${env.token}` } : {};
  try {
    const res = await fetchFn(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json', ...auth },
      next: { revalidate: 600 },
    } as RequestInit);
    if (res.ok) {
      const asset = apkAsset((await res.json()) as Release);
      if (asset && env.token && asset.url) {
        // Private repo: ask for the file itself; GitHub answers with a short-lived signed link.
        const file = await fetchFn(asset.url, {
          headers: { Accept: 'application/octet-stream', ...auth },
          redirect: 'manual',
          cache: 'no-store',
        });
        const signed = file.headers.get('location');
        if (signed && signed.startsWith('https://')) return signed;
      } else if (asset?.browser_download_url) {
        return asset.browser_download_url;
      }
    }
  } catch {
    // GitHub unreachable: use the fixed link below.
  }
  return fallback && fallback.startsWith('https://') ? fallback : null;
}
