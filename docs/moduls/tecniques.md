# Mòdul: Tècniques (catàleg)

- Ruta: `/tecniques`
- Fitxers: `src/pages/TecniquesPage.tsx`, `src/components/TecnicaItem.tsx`, `src/components/EstatCarrega.tsx`, `src/data/dojang.ts`
- Estat: validat al navegador i a l'emulador (Fase 3)

## Què fa
- Llista totes les tècniques. Cada fila (`TecnicaItem`) té la icona de la categoria, el nom RFET, el coreà "한글 (fonètica)" i la traducció; les línies buides no surten. Tocar-la obre `/tecniques/:id`.
- Cercador (`IonSearchbar`): busca al nom, al hangul, a la fonètica i a la traducció.
- Filtre **Categoria** (`IonSelect`): "Totes" o una de les 6 de l'API ("Sogui · Posicions"…).
- Filtre **Examen** (`IonSelect`): "Tots", "1r Dan" (grau 1) o "2n Dan" (grau ≤ 2, perquè a l'examen de 2n entren també les de 1r).
- Comptador "N de 84 tècniques". Quan hi ha algun filtre actiu, botó "Treure filtres".

## Dades i estat
- Font de dades: API, `fetchTecniques()` + `fetchCategories()` en paral·lel (`Promise.all`).
- `useState`: `tecniques`, `categories`, `loading` (comença a `true`), `error`, `query`, `categoria`, `grau`.
- `useEffect`: carrega en obrir la pàgina (`loadTecniques` amb `useCallback`).
- `useMemo`: `tecniquesFiltrades`.

## Estats de la UI
- Loading: `EstatCarrega` → spinner + "Carregant tècniques…".
- Buit: "No hi ha cap tècnica amb aquests filtres." + "Treure filtres".
- Error: `EstatCarrega` → missatge del servei en vermell + "Torna-ho a provar".

## Decisions i notes
- Els filtres viuen a la pàgina. A la Fase 6 es pujaran a `App.tsx` perquè Inici els pugui aplicar.
- Icones de categoria provisionals a `data/dojang.ts` (Sogui `accessibility`, Maki `shield`, Gong Kiok `handLeft`, Pum `sparkles`, Bal Kisul `flash`, Tuio `arrowUp`). Si arriba una categoria desconeguda, surt `helpCircleOutline`.
- Fase 4: s'hi afegiran "Només les que no domino" i "Mode repàs".
