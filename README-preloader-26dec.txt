ANKIT OPVS — PRELOADER + SECURITY UPDATE PACK (26 Dec 2026)
Zip: ankit-opvs-preloader-security-update-2026-12-26.zip

KYA NAYA HAI
- Premium preloader: orange "A" logo reveal + counter (0-100%) + curtain
  opening. Pehli visit ~1.15 second, usi session me dobara page khule to
  ~0.3 second. Reduced-motion walo ke liye preloader band.
- Chaaro theme (White / Black / Premium Ivory / Obsidian Gold) ke saath
  kaam karta hai. 5 language, Christmas offer (Premium Max ₹19,999,
  2 Jan 2027 11:59 PM tak) — sab waise ka waisa.
- vercel.json naya: security headers (CSP, HSTS, X-Frame-Options,
  nosniff, Referrer-Policy, Permissions-Policy). Site ka code copy
  rokna static site par poori tarah mumkin nahi, lekin ye headers
  clickjacking/XSS type hamlo se bachate hain.

GITHUB PAR UPLOAD / REPLACE KARO (zip ke 4 file, repo root par)
1. index.html      (replace)
2. preloader.css   (nayi file)
3. preloader.js    (nayi file)
4. vercel.json     (nayi file)

DELETE KARO
- Kuch nahi. Ek bhi file delete mat karo.

DO-NOT-TOUCH (bilkul mat chhedo)
- google4891d904e68de04c.html — Google verification file, kabhi delete nahi
- images/ folder — saari photo full colour, bina compression, waise hi
- styles.css, script.js, translations.js, projects.js — is pack me nahi
  hain, purane wale hi chalenge
- llms.txt, sitemap.xml, robots.txt (jo repo me hai), logo.svg, favicon.svg
- youtube-thumbnail-designer/ aur website-designer-giridih/ folder

UPLOAD KE BAAD CHECK
1. ankitopvs.vercel.app kholo — preloader dikhe, ~1 second me curtain
   khul kar hero aaye.
2. Page refresh karo — preloader bahut chhota dikhe.
3. Theme badal kar dekho (Black / Gold) — preloader usi rang me aaye.
4. Christmas offer ₹19,999 aur 2 January 2027 wali line check karo.
5. Kuch toote to purana index.html wapas daal do, preloader.css/js aur
   vercel.json delete karne se site pehle jaisi ho jayegi.
