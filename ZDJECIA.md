# Zdjęcia do koncepcji CASTELLUM

Wgraj pliki do folderu `public/zdjecia/` **dokładnie pod tymi nazwami**. Po wypchnięciu
na GitHub strona zbuduje się ponownie i zdjęcia pojawią się same – bez zmian w kodzie.
Dopóki pliku brak, dane miejsce na stronie się nie pokazuje (bez zaślepek).

- Format: `.jpg` (może też być `.webp` lub `.png` – wystarczy ta sama nazwa).
- Opcjonalnie wersje zoptymalizowane: `nazwa-800.webp` i `nazwa-1600.webp` – strona użyje ich sama.
- Zdjęcia o szerokości poniżej 1200 px są w dużych miejscach (slider, kafel w sekcji „Dlaczego”)
  automatycznie mocniej przyciemniane, żeby nie raziły niską jakością.

## Stan na teraz

**Są (10):** hero-dworzec, hero-krzeszow, hero-jatki, hero-termy, hero-wojanow, lubiaz, politechnika-a1,
rynek6, swidnica-dzwonnica, wieza-piastowska (wszystkie .webp).

**Brakuje (6) – na stronie ich nie ma, miejsca same się ukrywają:** hero-muzeum-warszawy,
bastion-sakwowy, karpacz-dom-kultury, jodlowa, siedziba, akademik-las.
Po wgraniu któregoś z nich pojawi się samo (slider, realizacje, aktualności, O firmie).

**Uwaga – jakość:** 8 zdjęć ma tylko 280×143 px, dworzec i Krzeszów 700×294 px. W sliderze są
dlatego mocno przyciemnione i rozmyte (tło), w kartach realizacji wyglądają poprawnie.
Wersje min. 1920 px szerokości (do slidera) bardzo poprawią odbiór strony.

**Uwaga – hero-wojanow.webp** przedstawia kościół, a nie Pałac Wojanów, więc nie jest używane.
Jeśli to pomyłka pliku – wgraj właściwe zdjęcie pałacu pod tą nazwą i dopisz slajd w `src/data/realizacje.ts`.

## Pełna lista

| Plik | Proporcje (min. szer.) | Gdzie | Co ma przedstawiać |
|---|---|---|---|
| hero-dworzec.jpg | 16:9 (1920 px) | slider, realizacje | Dworzec Główny PKP we Wrocławiu |
| hero-krzeszow.jpg | 16:9 (1920 px) | slider, zakres, realizacje | Bazylika Wniebowzięcia NMP w Krzeszowie |
| hero-wojanow.jpg | 16:9 (1920 px) | slider, sekcja „Dlaczego” | Pałac Wojanów, Kotlina Jeleniogórska |
| hero-termy.jpg | 16:9 (1920 px) | slider | Termy Cieplickie, Cieplice – Jelenia Góra |
| hero-muzeum-warszawy.jpg | 16:9 (1920 px) | slider, zakres | Muzeum Warszawy |
| hero-jatki.jpg | 16:9 (1920 px) | slider | Kamienica Jatki, ul. Malarska, Wrocław |
| swidnica-dzwonnica.jpg | 4:3 (1200 px) | realizacje (UNESCO) | Dzwonnica przy Kościele Pokoju w Świdnicy |
| lubiaz.jpg | 3:2 (1200 px) | zakres, realizacje | Kościół Wniebowzięcia NMP w Lubiążu |
| rynek6.jpg | 4:3 (1200 px) | realizacje | Kamienica Rynek 6 / Kiełbaśnicza 3/4, Wrocław |
| politechnika-a1.jpg | 3:2 (1200 px) | zakres, realizacje | Gmach Główny A-1 Politechniki Wrocławskiej |
| wieza-piastowska.jpg | 4:3 (1200 px) | realizacje | Wieża Piastowska w Opolu |
| bastion-sakwowy.jpg | 16:9 (1600 px) | realizacje, aktualności | Bastion Sakwowy we Wrocławiu |
| karpacz-dom-kultury.jpg | 3:2 (1200 px) | zakres, realizacje | Dom Kultury w Karpaczu |
| jodlowa.jpg | 3:2 (1200 px) | zakres, realizacje | Apartamenty Jodłowa, Wrocław |
| siedziba.jpg | 4:5 pion (1000 px) | O firmie (kadr w kształcie łuku) | Siedziba – gotyckie sklepienia krzyżowo-żebrowe. Jeśli brak, skopiuj inną realizację pod tą nazwą |
| akademik-las.jpg | 4:3 (1200 px) | realizacje (opcjonalnie) | Akademik LAS, ul. Prusa, Wrocław |

Zdjęcia pochodzą z obecnej strony castellum.pl – w koncepcji tylko do prywatnego podglądu.
