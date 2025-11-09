# CV/Portfolio-webbplats

En modern, responsiv CV/portfolio-webbplats byggd med Next.js, TypeScript, Tailwind CSS och Framer Motion.

## 🚀 Kom igång

### Installation

```bash
npm install
```

### Utveckling

```bash
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000) i din webbläsare.

### Bygga för produktion

```bash
npm run build
npm start
```

## 📁 Projektstruktur

```
├── app/
│   ├── layout.tsx          # Global layout och metadata
│   ├── page.tsx            # Huvudsida (CV one-pager)
│   ├── projects/
│   │   └── page.tsx        # Detaljerad projektsida
│   └── globals.css         # Globala stilar
├── components/
│   ├── Navbar.tsx          # Navigationsmeny
│   ├── Hero.tsx            # Hero-sektion
│   ├── AboutSection.tsx    # Om mig-sektion
│   ├── SkillsSection.tsx   # Färdigheter-sektion
│   ├── ProjectsGrid.tsx    # Projekt-grid
│   ├── Timeline.tsx        # Utbildning & erfarenhet
│   ├── ContactSection.tsx  # Kontaktsektion
│   └── Footer.tsx          # Footer
└── lib/
    └── content.ts          # Allt innehåll och data
```

## ✏️ Anpassa innehåll

Allt innehåll finns i `lib/content.ts`. Redigera denna fil för att uppdatera:

- **Personlig information**: Namn, roll, bio
- **Kontaktinformation**: E-post, GitHub, LinkedIn
- **Färdigheter**: Språk, verktyg, fokusområden
- **Projekt**: Titel, beskrivning, tech stack, länkar
- **Utbildning & erfarenhet**: Timeline-objekt

## 🎨 Design

- Modern, stilren design med mycket whitespace
- Stöd för dark mode (baserat på systeminställningar)
- Responsiv design för mobil och desktop
- Smooth scroll-animationer med Framer Motion
- Tillgänglighet: WCAG-tänk med landmarks, kontrast och aria-labels

## 🛠️ Teknisk stack

- **Next.js 14** (App Router) med TypeScript
- **Tailwind CSS** för styling
- **Framer Motion** för animationer
- **lucide-react** för ikoner

## 📦 Deploy

Projektet är redo att deployas direkt på Vercel:

1. Pusha koden till GitHub
2. Importera projektet i Vercel
3. Vercel kommer automatiskt att detektera Next.js och konfigurera allt

## 📝 Noteringar

- Kontaktformuläret har ingen backend – det visar bara en bekräftelse lokalt
- CV-download-länken är en placeholder – uppdatera `cvDownloadUrl` i `lib/content.ts`
- Alla länkar och kontaktuppgifter är placeholders – uppdatera i `lib/content.ts`

