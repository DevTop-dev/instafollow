import type { VercelRequest, VercelResponse } from '@vercel/node';
import chromium from '@sparticuz/chromium';
import { chromium as playwright } from 'playwright-core';

type Proxy = { server: string; username?: string; password?: string };

function pickProxy(): Proxy | undefined {
  try {
    const list: Proxy[] = JSON.parse(process.env.PROXIES || '[]');
    return list.length ? list[Math.floor(Math.random() * list.length)] : undefined;
  } catch {
    return undefined;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  let browser;
  try {
    browser = await playwright.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true,
      proxy: pickProxy(),
    });

    const page = await browser.newPage();
    await page.goto('https://www.instagram.com', {
      waitUntil: 'domcontentloaded',
      timeout: 20000,
    });

    const actions = ['follow', 'like', 'comment'];
    const action = actions[Math.floor(Math.random() * actions.length)];
    console.log('Action:', action);
    // TODO: ide jön a tényleges DOM-interakció

    res.status(200).json({ success: true, action, count: 1 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Action failed' });
  } finally {
    if (browser) await browser.close();
  }
}
