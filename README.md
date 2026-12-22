# dangos.lt: vieno puslapio svetainė

UAB „Avižieniai“ svetainės <https://www.dangos.lt/> turinys, sutrauktas į vieną puslapį. Išsamesnė informacija apie stogus ir fasadus nukreipiama į <https://eternitex.lt/> (tos pačios įmonės svetainė tuo pačiu adresu).

Statinis HTML, CSS ir JS, be priklausomybių. Įkelti į serverį: `index.html` ir `assets/`.

## Peržiūra

- **Gyva versija:** <https://arvydastry.github.io/dangos/> („GitHub Pages“ iš `main` šakos šaknies). Atnaujinimas: `git add -A`, `git commit`, `git push`, persigeneruoja maždaug per minutę.
- Vietoje: `python3 serve.py` ir atverti <http://localhost:8195/>. Galima atidaryti ir tiesiog `index.html`.

## Prieš keliant į dangos.lt

- Iš `index.html` išimti `noindex, nofollow`, pridėti `<link rel="canonical" href="https://www.dangos.lt/">`, o `og:url` ir `og:image` adresus pakeisti į dangos.lt.
- Seniems vidiniams dangos.lt adresams padaryti 301 nukreipimus.

## Slapukai

`assets/js/slapukai.js`: sutikimo juosta, pasirinkimas saugomas 6 mėn. slapuke „slapukai“, keičiamas poraštėje per „Slapukų nustatymai“. „Google Analytics“ kraunama tik lankytojui sutikus ir tik įrašius kodą į `GA_ID` failo viršuje. Kol `GA_ID` tuščias, statistika nerenkama.

## Iš kur duomenys

| Kas | Šaltinis |
|---|---|
| Gaminiai, aprašymai, medžiagų grupės, darbo laikas, bendras telefonas ir el. paštas | dangos.lt |
| Įmonės ir PVM kodai, kontaktiniai asmenys | eternitex.lt/kontaktai ir dangos.lt |
| „Eternit“ lakštų matmenys | dangos.lt, pločiai sutikrinti su eternitex.lt |
| Medžiagų sąrašai, gamintojai, Algio telefonas | kliento pataisos, 2026-12-22 |
| „Etna“, „Mitto“, „RoofArt“ logotipai | etna.lt, mitto.lt, „RoofArt“ katalogas iš eternitex.lt |
| Nuotraukos | abi svetainės. Hero nuotraukai viršuje pratęstas dangus |

## Dizainas

- Spalvos iš logotipo: mėlyna `#183176`, žalia `#188344`. Šriftas „Geologica“ (OFL, savame serveryje). Ikonos „Phosphor“ (MIT).
- Nuotraukų ir mygtukų kampai nukirsti įstrižai kaip „Eternit“ lakštų, sekcijų kraštai kartoja lakšto bangą (`assets/img/banga.svg`).
- Esant `prefers-reduced-motion` judesys išjungiamas, be JavaScript visas turinys matomas.
