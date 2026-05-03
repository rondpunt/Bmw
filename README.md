# Noah AI

Noah AI — Jouw Emotionele Coach. Web-app in React + Vite + Tailwind CSS
met oranje (#FF6B00) + zwart (#1A1A1A) thema en volledig Belgisch
Nederlandse interface.

## Schermen

- `/` — Welkomstscherm met Noah-logo, stats en lauwerkransen
- `/onboarding/1..3` — Driedelige onboarding met animerende SVG-lijnillustraties
- `/auth/email` — E-mailadres invoeren
- `/auth/verify` — Verificatiecode (4 cijfers, auto-focus)
- `/chat` — Hoofd chatscherm met Noah, spraakoproep-kaart en typing indicator
- `/instellingen` — Instellingen als bottom sheet (over `/chat`)
- `/premium` — Premium ontgrendel-pagina

## Thema

Alle kleuren, knopstijlen, inputs en typografie zijn gedefinieerd in
`tailwind.config.js` en `src/index.css`. Er wordt geen groen gebruikt.

- Achtergrond: `#FFFAF5` (warm crème)
- Primair: `#FF6B00`
- Hoofdtekst: `#1A1A1A`
- Invoervelden: `#FFF3EA`
- Lora (serif) voor titels, Inter (sans) voor body/knoppen

## Launch-logica

In `App.jsx`:

1. Als `onboarding_done` niet in localStorage → `/onboarding/1`
2. Anders als geen `auth_token` → `/auth/email`
3. Anders → `/chat`

Deze check wordt uitgevoerd wanneer de route `/start` wordt aangesproken.
Op de welkomstscherm `/` past de "Begin het gesprek"-knop dezelfde logica toe.

## Commando's

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # productie-build naar dist/
npm run preview
```

## Taal — Belgisch Nederlands

- Begroetingen: "Welkom", "Dag", "Goeiedag" — nooit "Hoi/Hey/Hi"
- "gsm" (niet "telefoon"), "e-mailadres" (met koppelteken)
- "versturen" (voorkeur boven "verzenden")
- Alle labels, knoppen en systeemteksten in het Nederlands
