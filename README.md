# Français Cardio IT V3 - Smart Mobile Trainer

Volledig afzonderlijk React/Vite-project met 2.500 leeritems en slimme herhaling.

## Nieuwe functies
- Smartphone-startscherm gericht op woorden oefenen
- Multiple Choice: Frans/Nederlands/gemengd
- Flashcards met voorkant/achterkant
- Spaced repetition per leeritem en per oefenrichting
- Keuzes: Opnieuw, Moeilijk, Goed, Makkelijk
- Moeilijke woorden krijgen voorrang
- Vervallen herhalingen krijgen voorrang
- Instelbaar aandeel nieuwe woorden
- Sessies van 10, 20, 30 of 50 kaarten
- Filter per module
- Streak, leerstatus en beheersing
- PWA-manifest en offline cache

## Installatie lokaal
1. Pak de ZIP uit in een nieuwe map, bijvoorbeeld C:\Projects\francais-cardio-it-v3
2. Open PowerShell IN die map. Controleer dat de prompt niet C:\Windows\System32 toont.
3. npm install
4. npm run dev -- --host
5. De pc toont een Network-adres. Open dat adres op een smartphone op hetzelfde wifi-netwerk.

## Installeren als app
Voor een echte installatie buiten het lokale netwerk moet de productiebuild via HTTPS worden gepubliceerd. Gebruik daarna in Chrome/Edge 'App installeren' of op iPhone Safari 'Zet op beginscherm'.

## Algoritme
- Opnieuw: circa 10 minuten
- Moeilijk: 1 dag
- Goed: 1 dag, daarna 3 dagen, daarna interval x ease factor
- Makkelijk: 3 dagen, daarna 7 dagen, daarna versneld interval
- Fouten verlagen de ease factor en verhogen de lapse-teller
- Items met minimaal 30 dagen interval en ease >= 2.3 gelden als beheerst
