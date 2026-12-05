<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/dojang-header-lletres-blanques.png">
    <img src="assets/dojang-header-lletres-negres.png" width="320" alt="Dojang">
  </picture>
</p>

# Dojang

**Dojang és la teva llibreta de taekwondo de butxaca.** Consulta les tècniques i les poomsaes del programa oficial d'examen de la RFET, aprèn què volen dir els noms en coreà i repassa el que entra al teu proper examen de gup o de Dan, fins a 2n Dan.

Projecte final de 0489. Programació Multimèdia i Dispositius Mòbils · Ionic React + Capacitor · Android.

<p>
  <img src="docs/captures/01-inici.png" width="200" alt="Inici: camí al cinturó Vermell">
  <img src="docs/captures/03-tecniques.png" width="200" alt="Tècniques amb filtres">
  <img src="docs/captures/04-detall.png" width="200" alt="Detall d'una tècnica">
  <img src="docs/captures/05-poomsaes.png" width="200" alt="Poomsaes">
</p>

## Objectiu
Qui prepara un examen de taekwondo ha de saber quines tècniques i poomsaes li demanaran, com es diuen en coreà i què volen dir. Normalment això està repartit entre un PDF de la federació, apunts i vídeos. Dojang ho reuneix en una app per consultar-ho al dojang des del mòbil, repassar-ho i portar el control del que ja domines.

## Funcionalitats
- **Inici: el meu examen.** Tries el teu proper examen i veus el camí fins al cinturó: un cercle amb els requisits dominats (tècniques + poomsaes), el progrés per categoria i les poomsaes que et demanaran. Als Dans, també les condicions de l'examen (edat, temps, Kyorugui, dobok). Tocar una categoria obre Tècniques amb aquest filtre i aquest examen ja aplicats.
- **Tècniques: catàleg de 93 tècniques.** Cerca pel nom, el hangul, la pronunciació o la traducció. Filtres per categoria, per examen i "només les que no domino". **Mode repàs**: amaga la traducció fins que toques la fila.
- **Detall de tècnica.** Nom, hangul, pronunciació, traducció i imatge (si en té). Botó "La domino", la teva foto fent la tècnica i enllaç al vídeo.
- **Poomsaes.** Taegeuk 1–8 i Koryo, cadascuna amb el seu cinturó, el significat, "La domino" i el vídeo oficial.
- **Coreà.** Compta fins a 10 (coreà propi i sino-coreà) i diccionari per entendre els noms de les tècniques, també amb Mode repàs.
- **Es guarda al mòbil** (`localStorage`): el cinturó triat, les tècniques i poomsaes dominades i les fotos.
- **Sense connexió**: un avís a dalt, el que ja s'ha carregat es continua veient i cada error té "Torna-ho a provar".

<p>
  <img src="docs/captures/02-inici-dan.png" width="200" alt="Inici amb 1r Dan i condicions de l'examen">
  <img src="docs/captures/06-corea.png" width="200" alt="Coreà">
  <img src="docs/captures/07-sense-connexio.png" width="200" alt="Avís sense connexió">
</p>

## API: Dojang API (pròpia, pública i sense claus)
- Base: `https://marccodinallonch.github.io/dojang-api/api/`
- Repositori: https://github.com/MarcCodinaLlonch/dojang-api
- **Per què pròpia:** no hi ha cap API pública amb el programa d'examen de taekwondo. El professor la va aprovar abans de començar.
- **Com es fa:** `db.json` (totes les dades) → `node generar.mjs` → fitxers JSON estàtics → GitHub Pages. És gratuïta, de només lectura, amb CORS obert (l'app hi accedeix amb `fetch`) i no necessita claus.
- **Només es demana el que es mostra:** com que és estàtica, no admet `limit` ni `fields`. Per això els fitxers ja es generen a la mida de cada pantalla: els llistats no porten els camps del detall (vídeo, imatge, requisits) i el detall d'una tècnica o d'un cinturó es demana per id, només quan s'obre.
- **Fonts:** programa oficial d'examen de Dan de la Real Federación Española de Taekwondo (RFET, WT); gups segons el programa d'un club; coreà amb el criteri del Kukkiwon; vídeos del canal oficial del Kukkiwon (només enllaçats).

Endpoints, tipus i decisions: [`docs/03-api.md`](docs/03-api.md).

## Funcionalitats natives (Capacitor)
| Plugin | On | Per què té sentit |
|---|---|---|
| **Network** (`@capacitor/network`) | Totes les pantalles | Al dojang no sempre hi ha cobertura. L'app avisa quan no hi ha connexió, desactiva els vídeos amb una explicació i continua mostrant el que ja s'ha carregat i el que està desat. L'avís desapareix sol quan torna la connexió. |
| **Haptics** (`@capacitor/haptics`) | "La domino" (detall i Poomsaes) | Una vibració curta confirma que has marcat una tècnica o una poomsae com a dominada, sense haver de mirar la pantalla. Si el mòbil no vibra, l'acció es fa igualment. |
| **Càmera** (`@capacitor/camera`) | Detall de tècnica | Et fas una foto fent la tècnica i la compares amb la imatge de referència. Es guarda al mòbil (una per tècnica) i es pot canviar o esborrar. Si no queda espai, l'app ho diu i continua funcionant. |

També hi ha `@capacitor/app` (botó enrere d'Android) i `@capacitor/keyboard` (la barra de pestanyes s'amaga amb el teclat), que fa servir Ionic sense codi propi.

### Permisos
L'app demana **només els permisos necessaris**: `INTERNET` (l'API), i `ACCESS_NETWORK_STATE` i `VIBRATE`, que afegeixen els plugins Network i Haptics.

**La càmera no demana permís, i és a propòsit.** L'app no declara el permís `CAMERA`: el plugin obre l'**app de càmera del sistema**, que ja té el seu propi permís, i retorna la foto. És el que recomana Android per a una app que només vol fer una foto, i evita demanar un permís que no cal. Tots els casos estan controlats: si cancel·les la càmera no passa res, si falla es mostra un missatge i l'app continua. Detall: [`docs/04-natives-i-permisos.md`](docs/04-natives-i-permisos.md).

## Tecnologia
Ionic React 9 · React 19 · React Router 6 · Capacitor 8.6 · Vite · TypeScript. Navegació amb pestanyes (`IonTabs`) i una ruta de detall (`/tecniques/:id`). Estructura `pages/` · `components/` · `services/` · `types/`, com a classe.

## Com executar-la
Cal **Node.js** (provat amb la 26) i, per al mòbil, **Android Studio**.

```bash
git clone https://github.com/MarcCodinaLlonch/dojang.git
cd dojang
npm install
ionic serve          # o: npm run dev
```

## Com compilar i obrir-la a Android
```bash
ionic build              # o: npm run build
npx cap sync android     # copia la web i els plugins al projecte Android
npx cap open android     # obre Android Studio → ▶ Run
```

**APK (debug):** Android Studio → *Build → Generate App Bundles or APKs → Generate APKs*. L'APK entregada és a [`apk/`](apk/). Requereix Android 7.0 (API 24) o superior.

## Documentació
La carpeta [`docs/`](docs/) recull tot el procés: requisits, idea, arquitectura, API, natives i permisos, UX, proves i el seguiment de cada sessió. L'índex és [`CLAUDE.md`](CLAUDE.md).

## Crèdits
- Tipografia **Montserrat** (SIL Open Font License), inclosa a l'app perquè funcioni sense connexió.
- Icones de la interfície: **Ionicons**.
- Icona de l'app, pantalla de càrrega i logotip "DOJANG" de la capçalera (`src/assets/dojang-header.webp`; al README, `assets/dojang-header-lletres-negres.png` (tema clar) i `-lletres-blanques.png` (tema fosc), transparents): disseny propi (`assets/icon-foreground.png`). Les mides d'Android es van fer a mà a partir d'aquesta imatge.
- Contingut: programa oficial d'examen de la RFET i Kukkiwon.
