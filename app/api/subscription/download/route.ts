import { NextRequest, NextResponse } from 'next/server';
import { getBackendUrl } from '@/lib/backend';
import { latestApkUrl } from '@/lib/latestApk';

/**
 * GET /api/subscription/download: the APK, for subscribers only.
 *
 * The download pass (a signed 24-hour token, kept in a cookie) is given after the OTP, or
 * straight away to a number that is already subscribed. The server checks it; without a valid
 * pass the visitor is sent to the subscribe page instead.
 */
export async function GET(req: NextRequest) {
  const subscribe = (reason: string) => NextResponse.redirect(new URL(`/subscribe?error=${reason}`, req.url));

  let backendUrl: string;
  try {
    backendUrl = getBackendUrl();
  } catch (configErr) {
    console.error('[/api/subscription/download] Configuration error:', configErr instanceof Error ? configErr.message : configErr);
    return subscribe('config_error');
  }

  const token = req.cookies.get('osudsheba_download_token')?.value || req.nextUrl.searchParams.get('token');
  if (!token) return subscribe('subscription_required');

  try {
    const checkUrl = new URL(`${backendUrl}/web-subscription/download-check`);
    checkUrl.searchParams.set('token', token);
    const check = await fetch(checkUrl.toString(), { headers: { Accept: 'application/json' }, cache: 'no-store' });
    if (!check.ok) return subscribe('subscription_required');

    // The newest release's APK, whatever it is named; the configured link only as a fallback.
    const apkUrl = await latestApkUrl(
      process.env.NEXT_PUBLIC_ANDROID_DOWNLOAD_URL ||
        process.env.ANDROID_DOWNLOAD_URL ||
        ((await check.json()) as { downloadUrl?: string }).downloadUrl,
    );
    if (!apkUrl) return subscribe('download_unavailable');

    const res = NextResponse.redirect(apkUrl);
    res.headers.set('Cache-Control', 'no-store');
    return res;
  } catch (err: unknown) {
    console.error(`[/api/subscription/download] Check failed at ${backendUrl}:`, err);
    return subscribe('verification_failed');
  }
}
