/**
 * The APK in the newest GitHub release, whatever its file name, so each release can be named
 * after its version (OsudSheba-1.0.3.apk) and the website still serves the newest one.
 *
 * GitHub allows 60 unsigned API calls per hour per address, so the answer is cached for 10
 * minutes (GITHUB_TOKEN raises the limit). If GitHub cannot be asked, the fixed link in
 * NEXT_PUBLIC_ANDROID_DOWNLOAD_URL is used instead.
 */
type Release = { assets?: { name?: string; browser_download_url?: string }[] };

export function apkFromRelease(release: Release): string | null {
  const apk = (release.assets || []).find(
    (a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk') && a.browser_download_url?.startsWith('https://'),
  );
  return apk?.browser_download_url ?? null;
}

export async function latestApkUrl(fallback: string | undefined): Promise<string | null> {
  const repo = process.env.GITHUB_RELEASES_REPO || 'fahim0huq/osudsheba-web';
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: {
        Accept: 'application/vnd.github+json',
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      next: { revalidate: 600 },
    });
    if (res.ok) {
      const url = apkFromRelease((await res.json()) as Release);
      if (url) return url;
    }
  } catch {
    // GitHub unreachable: use the fixed link below.
  }
  return fallback && fallback.startsWith('https://') ? fallback : null;
}
