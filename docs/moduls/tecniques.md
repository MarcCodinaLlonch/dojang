# Mòdul: Tècniques (catàleg)

- Ruta: `/tecniques`
- Fitxers: `src/pages/TecniquesPage.tsx`, `src/components/TecnicaItem.tsx`, `src/components/EstatCarrega.tsx`, `src/data/dojang.ts`
- Estat: validat al navegador i a l'emulador (Fases 3 i 4)

## Què fa
- Llista totes les tècniques. Cada fila (`TecnicaItem`) té la icona de la categoria, el nom RFET, el coreà "한글 (fonètica)" i la traducció; les línies buides no surten. Tocar-la obre `/tecniques/:id`.
- Cercador (`IonSearchbar`): busca al nom, al hangul, a la fonètica i a la traducció.
- Filtre **Categoria** (`IonSelect`): "Totes" o una de les 6 de l'API ("Sogui · Posicions"…).
- Filtre **Examen** (`IonSelect`): "Tots", "1r Dan" (grau 1) o "2n Dan" (grau ≤ 2, perquè a l'examen de 2n entren també les de 1r).
- Interruptor **Només les que no domino**: amaga les tècniques marcades com a dominades.
- Interruptor **Mode repàs**: les files només mostren el nom RFET; tocar-ne una mostra o amaga el coreà i la traducció (no obre el detall). Text d'ajuda "Toca una targeta per veure'n la traducció.". En desactivar-lo, es tornen a amagar totes.
- Les tècniques dominades porten una ✓ verda (`checkmarkCircle`) a la dreta.
- Comptador "N de 84 tècniques". Quan hi ha algun filtre actiu (també "Només les que no domino"), botó "Treure filtres".

## Dades i estat
- Font de dades: API, `fetchTecniques()` + `fetchCategories()` en paral·lel (`Promise.all`).
- `useState`: `tecniques`, `categories`, `loading` (comença a `true`), `error`, `query`, `nomesNoDominades`, `modeRepas`, `revelades` (ids de les files destapades).
- Props: `tecniquesDominades` (de `App.tsx`, veure `persistencia.md`) · `categoria`, `grau`, `onCanviarCategoria`, `onCanviarGrau` (filtres a `App.tsx`; `TOTES` i `TOTS_ELS_GRAUS` són a `data/dojang.ts`).
- `useEffect`: carrega en obrir la pàgina (`loadTecniques` amb `useCallback`).
- `useMemo`: `tecniquesFiltrades`.

## Estats de la UI
- Loading: `EstatCarrega` → spinner + "Carregant tècniques…".
- Buit: "No hi ha cap tècnica amb aquests filtres." + "Treure filtres".
- Error: `EstatCarrega` → missatge del servei en vermell + "Torna-ho a provar".

## Decisions i notes
- Fase 6 · Categoria i Examen viuen a `App.tsx` perquè Inici els pugui aplicar (veure `inici.md`). La cerca, "no domino" i el Mode repàs es queden a la pàgina. Els filtres no es desen: en tornar a obrir l'app, "Tots".
- Icones de categoria provisionals a `data/dojang.ts` (Sogui `accessibility`, Maki `shield`, Gong Kiok `handLeft`, Pum `sparkles`, Bal Kisul `flash`, Tuio `arrowUp`). Si arriba una categoria desconeguda, surt `helpCircleOutline`.
- Fase 4 · Amb el Mode repàs activat, tocar una fila només revela (decisió B-a): per obrir el detall cal desactivar-lo.
- Fase 4 · Si una fila destapada no té coreà ni traducció, surt "Encara no hi ha la traducció" en gris, perquè l'usuari vegi que el toc ha funcionat. Ara no passa mai, perquè les 84 tècniques tenen dades, però protegeix les tècniques que s'afegeixin més endavant.
- Fase 4 · El Mode repàs i el filtre "no domino" no es desen: en tornar a obrir l'app estan desactivats.
