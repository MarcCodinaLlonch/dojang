# Mòdul: Servei de l'API i tipus

- Ruta: — (no és una pantalla)
- Fitxers: `src/services/dojangService.ts`, `src/types/dojang.ts`
- Estat: fet (Fase 2, 28/11). El fan servir Tècniques i el detall (Fase 3)

## Què fa
- `API_URL` = `https://marccodinallonch.github.io/dojang-api/api/`
- `getJson(path, errorMessage, missatgeNoExisteix?)` privada (retorna `unknown`): `fetch` amb límit de 10 s (`AbortController`) → si se supera, "…: l'API tarda massa a respondre. Torna-ho a provar." → si no hi ha xarxa, "… Comprova la connexió i torna-ho a provar." → si és un 404, `missatgeNoExisteix` o "…: no existeix." → si `!response.ok`, error amb el codi HTTP → `response.json()`; si no és JSON, "…: la resposta no és vàlida. Torna-ho a provar.".
- `parseXxx` per model (`parseCategoria`, `parseTecnica`, `parsePoomsae`, `parseCinturoResum`, `parseCinturo`, `parseParaula`, `parseNombre`) amb les ajudes `text()`, `nombre()`, `ids()`, i `parseLlista()` / `parseDetall()`: valors per defecte i elements sense `id` descartats. Així la cerca de Tècniques sempre rep strings.
- `TECNICA_NO_EXISTEIX` ("Aquesta tècnica no existeix."): exportada perquè el detall no ofereixi "Torna-ho a provar".
- Una funció exportada per recurs: `fetchCategories`, `fetchTecniques`, `fetchTecnica(id)`, `fetchPoomsaes`, `fetchCinturons`, `fetchCinturo(id)`, `fetchVocabulari`, `fetchNombres`. Cadascuna amb el seu missatge d'error en català.

## Dades i estat
- El servei no guarda res. Les pàgines criden les funcions dins `useCallback` + `useEffect`, amb `loading`/`error` (patró de `docs/02-arquitectura.md`).

## Estats de la UI
- Els missatges d'error que llança el servei són els que la pàgina mostra amb `IonText color="danger"`.

## Decisions i notes
- 07/12 · Amb funcions de transformació (`parseXxx`, com `parseFeed` de classe) i límit de 10 s (substitueix "sense funció de transformació"): ho demana la revisió final, perquè un camp `null` o una resposta que no és JSON no deixin la pantalla en blanc ni un error en anglès.
- Sense `CapacitorHttp`: GitHub Pages respon amb `Access-Control-Allow-Origin: *`.
