# biznessMerch (`merch-web`)

Premium custom-merchandise ordering funnel — frontend MVP.

## Quick start

```bash
cd merch-web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo flow

1. Landing → **Start your kit**
2. Mobile → any 10-digit number → Send OTP
3. OTP → use `123456` (or any 6 digits)
4. Upload PNG/SVG logo
5. Select Welcome Kit and/or singles
6. Place logo on each mockup (drag / scale / rotate)
7. Set quantities → confirm address → Make Payment (stub)

## Stack

Next.js 15 App Router · Tailwind CSS 4 · Zustand · Fabric.js

## Notes

- Order state persists in `sessionStorage` (`biznessmerch-order`)
- OTP and payment are stubbed (`TODO` comments for backend)
- Brand logo: `public/logo.png`
