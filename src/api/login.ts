import { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    const { email, password, use2fa } = req.body;

    // 1. Mentés ideiglenes adatbázisba (pl. SQLite vagy Memory DB)
    // Itt szimuláljuk, hogy sikeres volt
    
    if (use2fa) {
        // Ide jönne a kód, ami elküldi a kódot a felhasználónak
        // vagy várja a beküldött kódot.
        // Mivel nincs valódi SMS gateway ingyen könnyen, 
        // ezt most úgy oldjuk meg, hogy a usernek meg kell adnia a kódot 
        // egy következő endpointon.
        return res.status(200).json({ success: true, message: 'Kérjük adja meg a 2FA kódot.' });
    }

    return res.status(200).json({ success: true });
}
