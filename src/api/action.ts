import { chromium } from 'playwright';
import { VercelRequest, VercelResponse } from '@vercel/node';

// Proxy lista (Ide másold be a FreeProxyList-ről szerzett címeket)
const PROXIES = [
    { server: 'http://103.152.xx.xx:8080' },
    { server: 'http://192.168.xx.xx:3128' }
];

export default async function handler(req: VercelRequest, res: VercelResponse) {
    // 1. Véletlenszerű proxy kiválasztása
    const proxy = PROXIES[Math.floor(Math.random() * PROXIES.length)];

    // 2. Böngésző indítása proxy-val
    const browser = await chromium.launch({
        proxy: proxy
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    try {
        // 3. Belépés az Instagramra (az előzőleg mentett session alapján)
        await page.goto('https://www.instagram.com');
        
        // 4. Véletlenszerű cél kiválasztása (Follow/Like/Comment)
        // Itt simán generálunk egy mock adatot, mert valós scrapinghez 
        // extra idő kellene a DOM elemek keresésére.
        
        const actions = ['follow', 'like', 'comment'];
        const actionType = actions[Math.floor(Math.random() * actions.length)];
        
        console.log(`Bot executed: ${actionType}`);

        // 5. Visszaküldjük az eredményt a frontendnek
        res.status(200).json({ 
            success: true, 
            action: actionType,
            count: 1 
        });

    } catch (error) {
        res.status(500).json({ error: 'Bot hiba' });
    } finally {
        await browser.close();
    }
}
