<div align="center">

<img src="docs/banner.svg" alt="Búho Menu Digital" width="100%"/>

<img src="https://readme-typing-svg.demolab.com?font=Playfair+Display&weight=600&size=22&duration=2600&pause=1100&color=FB923C&center=true&vCenter=true&random=false&width=780&height=40&lines=Escane%C3%A1.+Eleg%C3%AD.+Disfrut%C3%A1.;A+QR-ready+digital+menu+that+restaurants+actually+keep.;Vanilla+JS.+Zero+dependencies.+Mobile-first." alt="typing"/>

[![Platform](https://img.shields.io/badge/platform-Linux%20%7C%20macOS%20%7C%20Windows-8B5CF6?style=for-the-badge&logo=github&logoColor=white)](#)
[![Deps](https://img.shields.io/badge/npm%20dependencies-zero-success?style=for-the-badge)](#)
[![Mobile](https://img.shields.io/badge/design-mobile--first-FB923C?style=for-the-badge&logo=android&logoColor=white)](#)
[![License](https://img.shields.io/badge/license-MIT-F5C04E?style=for-the-badge)](#)

</div>

---

## 🦉 Menu Digital — the carta that lives behind a QR code

Restaurant owners hate printing menus. Customers hate sticky laminated ones. This is the fix: a **mobile-first digital menu** the owner edits in one file, printed as a QR on the table, served from any static host.

### What restaurants get

| Feature | Detail |
|---|---|
| **Categorías** | Sticky horizontal chips — `Cafés · Dulce · Salado` — instant filtering |
| **Búsqueda** | Live search with a graceful Spanish empty state |
| **Platos** | Emoji tiles, serif names, ember prices in `$U`, "Edición limitada" badges |
| **Llamar mozo** | One tap → toast confirmation (in production: WhatsApp deep link) |
| **Pedir la cuenta** | Same pattern — no more waving hands across the room |
| **WiFi footer** | Network + password pinned at the bottom — guests stop asking |

### QR workflow (2 minutes)

1. Deploy the folder to any static host (or open `index.html` on the venue's tablet).
2. Generate a QR pointing to the URL — free generators everywhere, or `npx qrcode "https://tu-carta.uy" -o qr.png`.
3. Print the QR on a table tent. Done — menu updates live from the file.

### Quickstart

```bash
# Linux / macOS
git clone https://github.com/Muhammad-Whiz/buho-menu-digital
cd buho-menu-digital && ./start.sh
```

```powershell
# Windows
git clone https://github.com/Muhammad-Whiz/buho-menu-digital
cd buho-menu-digital; .\start.bat
```

### Editing the menu

Open `menu.js` — the entire carta is one readable array:

```js
{ cat: "cafe", name: "V60 Etiopía Guji",
  desc: "Durazno y bergamota, lote 07",
  price: 220, emoji: "🌺", badge: "Edición limitada" }
```

Add a dish, save, refresh. No CMS, no database, no monthly fee.

### Structure

```
buho-menu-digital/
├── index.html      # shell: header, chips, list, footer
├── menu.css        # ember-orange mobile design (~170 lines)
├── menu.js         # catalog + search + waiter actions (~90 lines)
├── docs/banner.svg
├── start.sh / start.bat
├── package.json
└── LICENSE         # MIT
```

### Roadmap

- [x] Categories, search, badges, waiter/bill actions
- [x] Mobile-first with safe-area padding
- [ ] Admin edit mode with passcode — planned
- [ ] Multi-language toggle (ES/EN/PT) — planned

---

<div align="center">

**Part of the [Búho Labs collection](https://github.com/Muhammad-Whiz) — 12 signature products from Montevideo.**

</div>
