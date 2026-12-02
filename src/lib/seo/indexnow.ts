import { getSiteUrl } from './site-config';

/**
 * Sends a lightweight IndexNow ping to Bing/Yandex/DuckDuckGo/Copilot ecosystem
 * when INDEXNOW_KEY is configured in production environment variables.
 */
export async function notifyIndexNow(paths: string[]): Promise<void> {
  const key = process.env.INDEXNOW_KEY?.trim();
  const siteUrl = getSiteUrl();

  if (!key || siteUrl.includes('localhost')) {
    return;
  }

  try {
    const host = new URL(siteUrl).host;
    const urlList = paths.map((p) =>
      p.startsWith('http') ? p : `${siteUrl}${p.startsWith('/') ? p : `/${p}`}`
    );

    await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${siteUrl}/${key}.txt`,
        urlList,
      }),
    });
  } catch {
    // Non-blocking SEO ping; ignore transient network errors.
  }
}
