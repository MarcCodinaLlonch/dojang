# 03 · API

## API utilitzada
- **Dojang API**: API pròpia, pública, de només lectura i **sense claus**. Repositori a part `dojang-api`, publicat amb **GitHub Pages** (veure `../dojang-api/README.md`).
- Font de les dades: programa oficial d'examen de Dan de la RFET (WT). Gups: segons el club.
- GitHub Pages serveix amb CORS obert → n'hi ha prou amb `fetch` (sense `CapacitorHttp`).
- ✅ El professor ha confirmat que una API pròpia penjada és vàlida (sessió 2).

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
- `getJson<T>(path)` privada: `fetch(API_URL + path)` → `if (!response.ok) throw new Error(...)` → `response.json()`.
- Una funció exportada per recurs: `fetchCategories()`, `fetchTecniques()`, `fetchTecnica(id)`, `fetchPoomsaes()`, `fetchCinturons()`, `fetchCinturo(id)`, `fetchVocabulari()`, `fetchNombres()`.
- Errors amb missatge en català i entenedor ("No s'han pogut carregar les tècniques").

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
| Error / sense connexió | `IonText color="danger"` + botó "Torna-ho a provar" |
| Camp buit (hangul, traducció…) | No es mostra la línia; mai "undefined" ni parèntesis buits |
