import { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

// Egyszerű session tárolás (élesben DB-t használnál)
const sessions = new Map<string, { code: string; verified: boolean }>();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'POST') {
    const { email, password, code } = req.body;

    // 1. Ha még nincs session, hozzuk létre
    if (!sessions.has(email)) {
      const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
      sessions.set(email, { code: generatedCode, verified: false });
      
      // Itt küldenénk el valójában SMS-ben vagy Emailben
      console.log(`[2FA] Kód generálva ${email} számára: ${generatedCode}`);
      
      return res.status(200).json({ 
        success: true, 
        message: 'Kérjük add meg a kapott kódot.', 
        sessionId: email 
      });
    }

    // 2. Ha van session, ellenőrizzük a kódot
    const session = sessions.get(email);
    
    if (session && session.code === code) {
      session.verified = true;
      // Töröljük a session-t a biztonsági oltalom érdekében
      sessions.delete(email);
      
      return res.status(200).json({ 
        success: true, 
        message: 'Sikeres hitelesítés!',
        token: crypto.randomUUID() // Ez lenne a "bejelentkezett" státusz tokenje
      });
    } else {
      return res.status(400).json({ success: false, error: 'Helytelen kód.' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
