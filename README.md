# Unrestricted Grammar (Tipe 0) — Next.js

Website materi Teori Bahasa dan Otomata, dibuat dengan Next.js (App Router).

## Menjalankan
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # versi produksi
```

## Struktur
- `app/layout.js` — font (next/font), metadata
- `app/page.js` — seluruh isi materi (server component)
- `app/globals.css` — design token palet Holst + gaya
- `components/Derivation.jsx` — pemutar derivasi dan daftar aturan (state bersama)
- `components/Hierarchy.jsx` — lingkaran dan tab hierarki Chomsky
- `components/LiveRule.jsx` — demo penerapan aturan AB → a
- `components/WatchButton.jsx` — tombol “Tonton video” di beranda (scroll ke video lalu memutarnya)
- `public/video/` — `tata-grammar.mp4` dan poster `tata-poster.jpg`
- `components/Nav.jsx` — navigasi dengan penanda bagian aktif
