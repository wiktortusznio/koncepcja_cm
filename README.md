# Koncepcja nowej strony – CASTELLUM

Wstępna koncepcja strony głównej dla Przedsiębiorstwa Budowlano-Konserwatorskiego CASTELLUM
przygotowana przez Witrynownię. **To nie jest oficjalna strona firmy** (noindex, nofollow, bez sitemap).

## Jak to działa
- Astro 5, czysty CSS, lekki własny JS (`src/scripts/main.ts`).
- Wszystkie dane firmy: `src/data/site.ts`. Realizacje: `src/data/realizacje.ts`.
- Zdjęcia: `public/zdjecia/` – lista w `ZDJECIA.md`. Brakujące = zaślepki.
- Formularz: tryb demo (pusty `web3formsKey` w `site.ts`) – nic nie wysyła, pokazuje numer telefonu.
- Czcionki lokalnie (@fontsource): Instrument Sans 500/600 + Cormorant Garamond 600 (nagłówek hero, duże liczby).

## Uruchomienie lokalne
```bash
npm install
npm run dev
```

## Publikacja (GitHub Pages)
Workflow `.github/workflows/deploy.yml` buduje stronę przy każdym pushu do `main`.
Adres podkatalogu bierze się z nazwy repozytorium (np. `/koncepcja-cs/`).
W ustawieniach repozytorium: Settings → Pages → Source: **GitHub Actions**.

## Do uzupełnienia
- Adres centrali we Wrocławiu (`site.ts` → `oddzialy[0].adres`).
- Link do profilu na Facebooku (`site.ts` → `facebook`).
- Treść polityki prywatności – przy wersji docelowej.
