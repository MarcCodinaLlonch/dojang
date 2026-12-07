# 03 · API

## API utilitzada
- **Dojang API**: API pròpia, pública, de només lectura i **sense claus**. Repositori a part `dojang-api`, publicat amb **GitHub Pages** (veure `../dojang-api/README.md`).
- Font de les dades: programa oficial d'examen de Dan de la RFET (WT). Gups: segons el club.
- GitHub Pages serveix amb CORS obert → n'hi ha prou amb `fetch` (sense `CapacitorHttp`).
- ✅ El professor ha confirmat que una API pròpia penjada és vàlida (sessió 2).

## Com s'ha fet l'API i per què
Resum de les decisions sobre l'API (el detall i la data de cadascuna és a la taula de decisions de `seguiment.md`).

### Per què una API pròpia
- No hi ha cap API pública amb el programa d'examen de taekwondo: tècniques per cinturó, poomsaes, noms en coreà i requisits de cada grau. Sense aquestes dades, l'app no té sentit.
- L'enunciat demana una API externa real i, preferiblement, sense claus. Una API pròpia publicada a internet ho compleix, i **el professor ho va aprovar per correu** abans de començar (sessió 2).
- És un repositori públic a part, **`dojang-api`** (https://github.com/MarcCodinaLlonch/dojang-api), que no forma part del projecte Ionic. L'app hi accedeix per internet com a qualsevol altra API.

### Com es construeix
1. **`db.json`**: font única de totes les dades, editada a mà (6 categories, 93 tècniques, 9 poomsaes, 7 cinturons, 36 paraules i 10 números).
2. **`node generar.mjs`**: script de Node (sense dependències) que llegeix `db.json` i escriu els fitxers JSON de l'API a `api/`. Es regenera tot de zero cada vegada (menys les imatges), perquè no quedin fitxers d'elements esborrats.
3. **Push a GitHub**: GitHub Pages publica la carpeta `api/` a `https://marccodinallonch.github.io/dojang-api/api/` en un minut.

Per canviar una dada: editar `db.json` → `node generar.mjs` → commit i push. L'app no s'ha de tornar a compilar.

### Per què GitHub Pages
- **Gratuït i fiable**: no depèn d'un servidor propi que s'hagi de mantenir encès el dia de la correcció.
- **CORS obert**: el navegador i l'app hi poden accedir amb un `fetch` normal, com a classe (sense `CapacitorHttp`).
- **Sense claus**: no cal `.env` ni amagar cap secret al repositori.
- **Sense límit de mida**: es va considerar My JSON Server, però té un límit d'uns 10 KB i només el llistat de tècniques ja en fa uns 17.

### Com es demana només el que es mostra
Com que és una API estàtica, no admet paràmetres com `limit`, `fields` o `select`. En canvi, **els fitxers ja es generen a la mida de cada pantalla**:
- Els **llistats no porten els camps del detall**: `tecniques.json` (93 tècniques, ~17 KB) no porta ni el vídeo ni la imatge, i `cinturons.json` (~0,3 KB) només porta id, nom, tipus i ordre.
- El **detall es demana per id**, només quan l'usuari l'obre: `tecniques/{id}.json` (~0,2 KB) i `cinturons/{id}.json` (només el cinturó triat a Inici o a l'Examen de Tècniques).
- Les **imatges** són WebP de 600 px d'ample (~5 KB cadascuna) i només es carreguen al detall de la tècnica que en té.
- Tota l'API de text fa ~24 KB. No té sentit paginar un llistat de 93 elements que l'usuari filtra i cerca a la mateixa pantalla.

### D'on surten les dades
- **Tècniques i poomsaes**: *Programa oficial d'examen de cinturons negres de 1r a 9è Dan* de la Real Federación Española de Taekwondo (RFET, WT). L'app arriba fins a 2n Dan.
- **Gups** (Groc → Vermell): programa d'un club, pendent de revisar amb el professor del club de l'usuari.
- **Coreà** (hangul i romanització): criteri del Kukkiwon, pendent de la revisió final de l'usuari amb el seu professor.
- **Vídeos de les poomsaes**: canal oficial del Kukkiwon a YouTube. L'app només hi enllaça; no n'insereix cap.
- **Imatges de les tècniques**: captures de l'usuari, fetes servir amb permís i convertides a WebP. 56 de 93 en tenen; si una tècnica no en té, el detall no mostra res.

### Limitacions
- **Només de lectura**: el que l'usuari guarda (dominades, cinturó triat, fotos) va al `localStorage` del mòbil, no a l'API.
- **Memòria cau de GitHub Pages**: un canvi pot trigar uns 10 minuts a arribar a l'app.
- **Contingut congelat des de l'entrega fins a la nota**, perquè el professor provi el mateix que s'ha entregat (`seguiment.md`, Fase 10).

## Endpoints
Base: `https://marccodinallonch.github.io/dojang-api/api/` (constant `API_URL` al servei).

| Ús a l'app | Endpoint | Pantalla |
|---|---|---|
| Categories (filtres i progrés) | `categories.json` | Tècniques, Inici |
| Llistat de tècniques | `tecniques.json` | Tècniques, Inici |
| Detall de tècnica | `tecniques/{id}.json` | Detall |
| Poomsaes | `poomsaes.json` | Poomsaes |
| Llistat de cinturons (desplegable) | `cinturons.json` | Inici |
| Requisits d'un cinturó | `cinturons/{id}.json` | Inici (només el triat) |
| Vocabulari | `vocabulari.json` | Coreà |
| Números | `nombres.json` | Coreà |

Regla: els llistats no porten camps que només es fan servir al detall (el vídeo i la imatge de la tècnica, els requisits del cinturó). Només es demana el cinturó triat.

## Servei (`src/services/dojangService.ts`)
Patró de RenfeLiveMap:
- `getJson(path, errorMessage, missatgeNoExisteix?)` privada, retorna `unknown`: `fetch(API_URL + path)` amb un límit de **10 s** (`AbortController`, `TEMPS_MAXIM_MS`) → 404: "…: no existeix." (o el missatge propi, p. ex. "Aquesta tècnica no existeix.") → `if (!response.ok) throw new Error(...)` → `response.json()` dins `try/catch`.
- Funcions de transformació `parseXxx` (com `parseFeed` de classe, des del 07/12): converteixen el JSON cru als tipus de `types/`, posen valors per defecte als camps que falten (`''`, `0`, `[]`) i descarten els elements sense `id`. Al detall, un objecte invàlid és un error.
- Una funció exportada per recurs: `fetchCategories()`, `fetchTecniques()`, `fetchTecnica(id)`, `fetchPoomsaes()`, `fetchCinturons()`, `fetchCinturo(id)`, `fetchVocabulari()`, `fetchNombres()`.
- Errors amb missatge en català i entenedor ("No s'han pogut carregar les tècniques"): sense xarxa ("Comprova la connexió…"), temps esgotat ("l'API tarda massa a respondre"), resposta que no és JSON ("la resposta no és vàlida") i HTTP.

## Tipus (`src/types/dojang.ts`)
```ts
export interface Categoria { id: string; nom: string; hangul: string; fonetica: string; traduccio: string; }

export interface Tecnica {
  id: number;
  nom: string;        // com l'escriu la RFET
  hangul: string;
  fonetica: string;
  traduccio: string;
  categoria: string;  // id de Categoria
  grau: number;       // primer cinturó on surt: 1 Groc … 5 Vermell, 6 1r Dan, 7 2n Dan
  video?: string;     // només al detall; pot ser buit
  imatge?: string;    // només al detall; ruta relativa a l'API ("imatges/ap-chagui.webp"); pot ser buida
}

export interface Poomsae { id: number; nom: string; hangul: string; fonetica: string; significat: string; cinturo: number /* id del cinturó al qual pertany */; video: string; }

export interface CinturoResum { id: number; nom: string; tipus: 'gup' | 'dan'; ordre: number; }
export interface Cinturo extends CinturoResum { poomsaes: number[]; tecniques: number[] /* acumulades; filtre "Examen" */; requisits: string /* només Dans, separat per " · "; buit als gups */; poomsaeObligatoria?: number; }

export interface Paraula { id: number; nom: string; hangul: string; fonetica: string; significat: string; tipus: string; }

export interface Nombre { id: number; valor: number; coreaHangul: string; coreaFonetica: string; sinoHangul: string; sinoFonetica: string; }
```

## Estats de cada petició
| Estat | Què veu l'usuari |
|---|---|
| Carregant | `IonSpinner` + text ("Carregant tècniques…") |
| Dades | Llista o targetes |
| Sense resultats | Text "No hi ha cap tècnica amb aquests filtres" + botó "Treure filtres" |
| Error / sense connexió / més de 10 s / resposta no vàlida | `IonText color="danger"` + botó "Torna-ho a provar" |
| Tècnica que no existeix (404) | "Aquesta tècnica no existeix." + "Torna a Tècniques" (sense reintent) |
| Camp buit (hangul, traducció…) | No es mostra la línia; mai "undefined" ni parèntesis buits |
