# Mòdul: Servei de l'API i tipus

- Ruta: — (no és una pantalla)
- Fitxers: `src/services/dojangService.ts`, `src/types/dojang.ts`
- Estat: fet (Fase 2, 28/11). Compila i passa el lint, però encara no el fa servir cap pàgina: es provarà de debò a la Fase 3

## Què fa
- `API_URL` = `https://marccodinallonch.github.io/dojang-api/api/`
- `getJson<T>(path, errorMessage)` privada: `fetch` → si no hi ha xarxa, error "… Comprova la connexió i torna-ho a provar." → si `!response.ok`, error amb el codi HTTP → `response.json()`.
- Una funció exportada per recurs: `fetchCategories`, `fetchTecniques`, `fetchTecnica(id)`, `fetchPoomsaes`, `fetchCinturons`, `fetchCinturo(id)`, `fetchVocabulari`, `fetchNombres`. Cadascuna amb el seu missatge d'error en català.

## Dades i estat
- El servei no guarda res. Les pàgines criden les funcions dins `useCallback` + `useEffect`, amb `loading`/`error` (patró de `docs/02-arquitectura.md`).

## Estats de la UI
- Els missatges d'error que llança el servei són els que la pàgina mostra amb `IonText color="danger"`.

## Decisions i notes
- Sense funció de transformació (`parseFeed`): l'API és nostra i els JSON ja tenen el format dels tipus de `src/types/dojang.ts`.
- Sense `CapacitorHttp`: GitHub Pages respon amb `Access-Control-Allow-Origin: *`.
