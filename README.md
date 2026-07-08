# Herz Routes Trebinje — Web sajt

Gotov statički sajt (HTML/CSS/JS), spreman za GitHub Pages.
**Ova verzija je spljoštena** (svi fajlovi u jednom nivou, bez podfoldera)
radi lakšeg otpremanja sa telefona.

## Kako postaviti sa telefona (GitHub Pages)

1. Raspakuj (unzip) ovaj fajl na telefonu — na Androidu koristi ugrađeni
   "Files" ili ZIP Extractor; na iPhone-u otvori zip u aplikaciji Files.
2. Otvori **github.com** u browseru na telefonu (Chrome/Safari — ne treba
   GitHub app, on ne podržava otpremanje fajlova) i uloguj se.
3. Napravi novi repozitorij: **+** (gore desno) → **New repository** → upiši
   ime, npr. `herz-routes-web` → ostavi **Public** → **NE** čekiraj "Add
   README" → **Create repository**.
4. Na praznoj repo stranici, tapni link **"uploading an existing file"**.
5. Tapni **"choose your files"** i u pretraživaču fajlova na telefonu
   pronađi raspakovani folder — **selektuj SVE fajlove odjednom** (dugi
   pritisak na jedan fajl, zatim tapkaj ostale, ili "Select all" ako
   opcija postoji). Pošto su svi fajlovi u jednom nivou (bez podfoldera),
   ovo bi trebalo da radi glatko i na malom ekranu.
6. Skroluj dolje, tapni **"Commit changes"**.
7. Idi na **Settings → Pages** (možda ćeš morati prevrnuti telefon
   horizontalno ili tapnuti "Desktop site" u browseru da vidiš cijeli meni).
8. Pod "Branch" izaberi `main` i `/ (root)` → **Save**.
9. Za 1-2 minuta sajt je live na:
   `https://tvoje-korisnicko-ime.github.io/herz-routes-web/`

💡 Ako ti se pretraživač fajlova na telefonu buni ili ne dozvoljava izbor
svih fajlova odjednom, otpremaj u dva-tri navrata (npr. prvo sve .jpg
slike, pa onda index.html/style.css/script.js) — GitHub dodaje fajlove
jedan preko drugog bez brisanja prethodnih.

---

## Šta MORAŠ zamijeniti prije objave

- **Slike** — sve slike u glavnom folderu su privremene (generisane
  gradijentom). Zamijeni ih stvarnim fotografijama sa ISTIM imenom fajla:
  - `hero.jpg`, `hiking.jpg`, `kayak.jpg`, `moto.jpg`, `enduro.jpg`,
    `boat.jpg`, `paintball.jpg`, `viaferrata.jpg`
  - Preporučena veličina: min. 1200×1350px, format JPG, do ~300KB po slici
    (kompresuj na tinypng.com prije uploada radi brzine sajta)
  - Da zamijeniš sliku: otpremi novu sa **istim imenom** preko GitHub-a
    ("Add file → Upload files"), GitHub će ponuditi da prepiše staru
- **Tim** — dodaj fotografije vodiča kao `vodic-1.jpg`, `vodic-2.jpg`,
  `vodic-3.jpg` u glavni folder i zamijeni imena/uloge u `index.html`
- **Tekstovi** — pretraži `index.html` za oznaku `[TEKST ZA ZAMJENU]` i
  `[ODGOVOR ZA ZAMJENU]` i zamijeni stvarnim sadržajem
- **Radno vrijeme** — u sekciji Kontakt zamijeni `[RADNO VRIJEME ZA ZAMJENU]`
  stvarnim podatkom (email `herzroutes@gmail.com` je već ubačen)
- **Facebook link** — provjeri da li je `facebook.com/HerzRoutes` tačan URL
  tvoje stranice (kliknuo sam na pretpostavku iz naziva) i po potrebi ispravi
  u `index.html`, sekcija Kontakt → `social-row`
- **Telefon/WhatsApp** — trenutno nema telefona pa je WhatsApp dugme
  uklonjeno. Kad budeš imala broj, javi Claude-u da ga vrati (dodaje se
  plutajuće dugme + link u kontakt listi)
- **Cijene** — provjeri i po potrebi izmijeni cijene tura u `index.html`
  (trenutno su placeholder u KM)

- **Partnerski apartmani (booking linkovi)** — kad dobiješ linkove ka
  Booking.com/Airbnb stranicama partnerskih apartmana, otvori `index.html`,
  pronađi `id="partnerStays"` (sekcija Smještaj) i za svaki apartman dodaj
  blok po ovom obrascu (kopiraj/zalijepi i izmijeni):
  ```html
  <div class="partner-stay">
    <span class="partner-name">Naziv apartmana</span>
    <a href="PRAVI_BOOKING_LINK_OVDJE" class="btn btn-ghost btn-small" target="_blank" rel="noopener">Rezerviši →</a>
  </div>
  ```
  Ili samo pošalji linkove i nazive Claude-u — ubacićemo ih direktno.

## Struktura fajlova (spljoštena — bez podfoldera, radi lakšeg mobilnog uploada)

```
/
├── index.html          → cijeli sadržaj sajta
├── style.css            → sav dizajn
├── script.js             → galerija, FAQ, meni, lightbox
├── logo.png              → tvoj logo (bez pozadine)
├── hero.jpg, hiking.jpg, kayak.jpg, moto.jpg, enduro.jpg,
│   boat.jpg, paintball.jpg, viaferrata.jpg   → SLIKE ZA ZAMJENU (vidi gore)
├── vodic-1.jpg, vodic-2.jpg, vodic-3.jpg     → fotografije tima (dodaj naknadno)
└── README.md
```

## Dodavanje engleskog jezika (kasnije)

Sajt trenutno ima BS/EN prekidač u navigaciji (gore desno) ali je pripremljen
samo bosanski tekst. Za dodavanje engleskog, javi Claude-u (ili drugom AI
alatu) da doda `data-bs` / `data-en` atribute i JS koji mijenja tekst na
klik — struktura je već spremna za to.

## Napomena o kontakt formi

Forma je podešena da otvori korisnikov email program (Gmail/Outlook/Mail app)
sa već popunjenom porukom ka `herzroutes@gmail.com`, kad gost klikne
"Pošalji upit". Ovo je najjednostavnije rješenje bez registracije na
dodatne servise, ALI:

- Radi samo ako gost ima podešen email program na svom uređaju/browseru
  (na mobitelu obično radi glatko, na desktopu ponekad zahtijeva da prvo
  poveže Gmail kao podrazumijevani mail klijent)
- Gost mora sam kliknuti "Pošalji" u svom email programu — poruka se ne
  šalje automatski u pozadini

Ako primijetiš da ti upiti ne stižu pouzdano, najbolja nadogradnja je
besplatan nalog na [formspree.io](https://formspree.io) (do 50 poruka
mjesečno besplatno, bez potrebe da gost ima email program) — samo javi
Claude-u i prebacujemo formu na to.
