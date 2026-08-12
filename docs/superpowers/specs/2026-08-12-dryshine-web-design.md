# DryShine Web — Design Spec

Datum: 2026-08-12

## Pregled

Jednostranična (one-page) marketinška web stranica za DryShine, obrt za dubinsko čišćenje
automobila, tepiha i namještaja iz Splita. Stranica opisuje usluge, prikazuje cjenik,
izmišljene recenzije i kontakt formu. Naglasak je na "posebnom", animiranom, premium
osjećaju koji odgovara tamnom/tirkiznom (cyan) brendu tvrtke.

## Brend (izvučeno iz loga i plakata)

- **Naziv:** DryShine — Dubinsko čišćenje
- **Lokacija:** Split
- **Slogan:** "Prljavo ⚡ Blistavo. Vidite razliku. Osjetite razliku."
- **Kontakt:** +385 91 730 7839, Instagram @dryshine.split
- **Boje:** duboko crna pozadina (#0a0a0a–#0d0d0d), tirkizna/cyan naglasak (~#1de9d0,
  točan ton uzet iz priloženog loga), bijeli naslovi, svijetlo siva (#c0c0c0) body tekst
- **Fontovi:** bold uppercase condensed sans za naslove (npr. Oswald / Bebas Neue) —
  industrijski/tech feel kao na plakatu; čist sans (npr. Inter / Manrope) za body tekst
- **Vizualni stil:** neon/glow rubovi na ikonama i CTA elementima, tanke cyan linije kao
  separatori (kao "TAKOĐER RADIMO" panel na plakatu)

## Opseg

Uključeno: dubinsko pranje auta, tepiha, namještaja. Cjenik za sve tri kategorije plus
najam uređaja (iz priložene slike cjenika).

Izostavljeno (namjerno, po odluci klijenta): auto multimedija i rikverc kamere — te
usluge se pojavljuju na plakatu ali nisu dio ovog opsega stranice.

Vizuali: nema još pravih fotografija. Koriste se AI-generirani placeholder vizuali u
stilu priloženog plakata (prije/poslije scene), jasno strukturirani tako da se kasnije
lako zamijene pravim fotografijama klijenta bez promjene layouta.

Radno vrijeme i područje pokrivenosti: nisu poznati. Koristi se generički placeholder
tekst ("Split i okolica", "Radnim danom i vikendom — po dogovoru") koji je lako
zamijeniti kad klijent pošalje stvarne podatke.

## Struktura stranice (sekcije, redoslijedom scrolla)

1. **Hero** — logo, veliki naslov "PRLJAVO ⚡ BLISTAVO" stil, podnaslov "Vidite razliku.
   Osjetite razliku.", CTA gumb "Zatraži ponudu" (scroll do kontakt forme), parallax
   pozadinska slika (magla/dim iz plakat stila)
2. **O nama** — kratak opis tvrtke (2-3 rečenice) + 3 "zašto mi" istaknute točke:
   profesionalna oprema, garancija kvalitete, brzina/pouzdanost
3. **Usluge** — 3 kartice: Auto / Tepisi / Namještaj — svaka s ikonom (u stilu loga),
   kratkim opisom i interaktivnim prije/poslije sliderom
4. **Cjenik** — sadržaj (usluge i cijene) preuzet iz priložene slike cjenika, ali
   redizajniran u tamnom/cyan stilu stranice (izgled originalnog cjenika se NE kopira):
   - Dubinsko pranje auta: malo 120€, srednje 135€, veliko 150€
   - Dubinsko pranje namještaja: fotelja 25€, dvosjed 35€, trosjed 45€,
     kutna garnitura 40-60€, madraci 20-40€, stolice 4-8€, tepisi na upit
   - Najam uređaja: Puzzi 10/1 35€, paročistač 15€, dodatna oprema po dogovoru
   - Napomena: ekstra prljav auto/namještaj se dodatno naplaćuje
5. **Recenzije** — 3-4 izmišljene recenzije (ime, ocjena zvjezdicama, kratak citat),
   jasno naznačene u kodu/komentaru kao placeholder sadržaj za kasniju zamjenu
6. **Kontakt** — forma (ime, email ili telefon, poruka) koja šalje upit na klijentov
   email; statični podaci: telefon, Instagram, "Split i okolica"

## Animacije i interaktivnost ("poseban" osjećaj)

- **Parallax scroll u Hero sekciji** — pozadinska slika pomiče se sporije od
  teksta/CTA-a sprijeda (efekt dubine pri scrollu)
- **Scroll-triggered reveal** — sekcije Usluge/Cjenik/Recenzije fade-in + slide-up kad
  uđu u viewport
- **Prije/poslije drag-slider** — na karticama usluga, korisnik povlači da otkrije
  razliku prije/poslije čišćenja
- **Hover glow/pulse** — suptilni cyan glow na CTA gumbima i ikonama pri hoveru
- **Sticky nav s auto-hide** — navigacija se skriva pri scrollu prema dolje, pojavljuje
  pri scrollu prema gore, blur pozadina

Sve animacije rade preko CSS transformi/GPU-accelerated pristupa (ne teški JS scroll
listeneri) radi performansi.

## Tehnički stack

- **Next.js** (App Router), TypeScript
- **Tailwind CSS** za stiliziranje po dizajn sustavu iznad
- **Framer Motion** za scroll-reveal, parallax i hover animacije
- **react-compare-slider** (ili ekvivalent) za prije/poslije slider na karticama usluga
- **Kontakt forma:** Resend za slanje emaila klijentu — nema potrebe za bazom podataka
  ili punim backendom; forma je Server Action koja poziva Resend API

## Error handling

- Kontakt forma: validacija na klijentu (obavezna polja) + poruka o uspjehu/grešci
  nakon submita; ako Resend API padne, korisniku se prikaže jasna poruka da pokuša
  ponovno ili nazove izravno
- Nedostupne slike (placeholder do stvarnih fotki): koriste se lokalno spremljeni
  generirani vizuali, ne eksterni linkovi koji mogu puknuti

## Testiranje

- Ručna provjera u browseru: golden path (scroll kroz sve sekcije, submit kontakt
  forme) + provjera parallax/reveal animacija na desktopu i mobitelu (responsive)
- Provjera da forma stvarno šalje email (test submit tijekom razvoja)
- Lighthouse/performance provjera da animacije ne degradiraju scroll performanse

## GitHub

- Repozitorij: `dryshine-web`, javan (public), na korisnikovom GitHub računu, kreiran
  putem `gh` CLI-a
- Česti, opisni commitovi tijekom razvoja (po logičkim koracima, ne jedan veliki commit)
