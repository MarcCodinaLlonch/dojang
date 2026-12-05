# Mòdul: Tècniques (catàleg)

- Ruta: `/tecniques`
- Fitxers: `src/pages/TecniquesPage.tsx` + `.css` (cercador arrodonit i a l'amplada de les llistes, classe `tecniques-cercador`), `src/components/TecnicaItem.tsx`, `src/components/EstatCarrega.tsx`, `src/data/dojang.ts`
- Estat: validat al navegador i a l'emulador (Fases 3, 4 i 6, i gups)

## Què fa
- Llista totes les tècniques. Cada fila (`TecnicaItem`) té la icona de la categoria, el nom RFET, el coreà "한글 (fonètica)" i la traducció; les línies buides no surten. Tocar-la obre `/tecniques/:id`.
- Cercador (`IonSearchbar`): busca al nom, al hangul, a la fonètica i a la traducció.
- Filtre **Categoria** (`IonSelect`): "Totes" o una de les 6 de l'API ("Sogui · Posicions"…).
- Filtre **Examen** (`IonSelect`): "Tots" o un cinturó de `cinturons.json` (Groc … 2n Dan). En triar-ne un, es demana només `cinturons/{id}.json` i es mostren les seves `tecniques` (llista acumulada), amb loading i error propis.
- Interruptor **Només les que no domino**: amaga les tècniques marcades com a dominades.
- Interruptor **Mode repàs**: les files només mostren el nom RFET; tocar-ne una mostra o amaga el coreà i la traducció (no obre el detall). Text d'ajuda "Toca una targeta per veure'n la traducció.". En desactivar-lo, es tornen a amagar totes.
- Les tècniques dominades porten una ✓ verda (`checkmarkCircle`) a la dreta.
- Comptador "N de 93 tècniques". Quan hi ha algun filtre actiu (també "Només les que no domino"), botó "Treure filtres".

## Dades i estat
- Font de dades: API, `fetchTecniques()` + `fetchCategories()` + `fetchCinturons()` en paral·lel (`Promise.all`) · `fetchCinturo(examen)` en triar examen.
- `useState`: `tecniques`, `categories`, `cinturons`, `loading` (comença a `true`), `error`, `cinturoExamen`, `loadingExamen`, `errorExamen`, `query`, `nomesNoDominades`, `modeRepas`, `revelades` (ids de les files destapades).
- Props: `tecniquesDominades` (de `App.tsx`, veure `persistencia.md`) · `categoria`, `examen` (id del cinturó), `onCanviarCategoria`, `onCanviarExamen` (filtres a `App.tsx`; `TOTES` i `TOTS_ELS_EXAMENS` són a `data/dojang.ts`).
- `useEffect`: `loadTecniques` en obrir la pàgina · `loadExamen` cada cop que canvia `examen`.
- `useMemo`: `tecniquesFiltrades`.

## Estats de la UI
- Loading: `EstatCarrega` → spinner + "Carregant tècniques…".
- Buit: "No hi ha cap tècnica amb aquests filtres." + "Treure filtres".
- Error: `EstatCarrega` → missatge del servei en vermell + "Torna-ho a provar".

## Decisions i notes
- Fase 6 · Categoria i Examen viuen a `App.tsx` perquè Inici els pugui aplicar (veure `inici.md`). La cerca, "no domino" i el Mode repàs es queden a la pàgina. Els filtres no es desen: en tornar a obrir l'app, "Tots".
- Icones de categoria d'Ionicons a `data/dojang.ts`, definitives (05/12) (Sogui `accessibility`, Maki `shield`, Gong Kiok `handLeft`, Pum `sparkles`, Bal Kisul `flash`, Tuio `arrowUp`). Si arriba una categoria desconeguda, surt `helpCircleOutline`.
- Fase 4 · Amb el Mode repàs activat, tocar una fila només revela (decisió B-a): per obrir el detall cal desactivar-lo.
- Fase 4 · Si una fila destapada no té coreà ni traducció, surt "Encara no hi ha la traducció" en gris, perquè l'usuari vegi que el toc ha funcionat. Ara no passa mai, perquè totes les tècniques tenen dades, però protegeix les que s'afegeixin més endavant.
- Gups (29/11) · El filtre Examen va per la llista de tècniques de cada cinturó (opció b), no pel `grau`: així les 9 tècniques del club (85–93) surten als gups però no als Dans. El `grau` només serveix per al text del detall ("Maki · Groc"). La llista no es mostra fins que han arribat les tècniques de l'examen triat (`examenLlest`).
- Fase 4 · El Mode repàs i el filtre "no domino" no es desen: en tornar a obrir l'app estan desactivats.
