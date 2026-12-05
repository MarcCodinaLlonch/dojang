# Mòdul: Persistència (dominades i cinturó objectiu)

- Ruta: — (estat global a `App.tsx`)
- Fitxers: `src/App.tsx`
- Estat: validat al navegador i a l'emulador (tècniques Fase 4, poomsaes Fase 5)

## Què fa
Guarda quines tècniques i quines poomsaes domina l'usuari i ho manté encara que es tanqui l'app.

## Dades i estat
- Font de dades: `localStorage`, claus `dojang-tecniques-dominades` i `dojang-poomsaes-dominades` → arrays d'ids (`[1, 5, 12]`).
- Helpers comuns a `App.tsx` (fora del component): `llegirIds(clau)` (`JSON.parse` dins `try/catch`; dades malmeses o no numèriques → `[]`), `desarIds(clau, ids)` (dins `try/catch`; si no hi ha espai, l'app continua amb l'estat en memòria). `toggleId(ids, id)` és a `data/dojang.ts` (des del 05/12) perquè també la fan servir les files destapades del Mode repàs de Tècniques i Coreà.
- `useState` amb lectura mandrosa per a cada llista + un `useEffect` per llista que desa quan canvia.
- `toggleTecnicaDominada(id)` i `togglePoomsaeDominada(id)`.
- Props: `tecniquesDominades` → `TecniquesPage` i `TecnicaDetallPage`; `onToggleDominada` → `TecnicaDetallPage`. `poomsaesDominades` + `onToggleDominada` → `PoomsaesPage`.

## Estats de la UI
- No té UI pròpia: es veu al botó "La domino" del detall, a la ✓ del llistat i al filtre "Només les que no domino".

## Decisions i notes
- Patró de TaskFlow (estat a `App.tsx` + props + `localStorage`).
- Es desen ids i no tècniques senceres: les dades sempre venen de l'API.
- Fase 6 · Cinturó objectiu: clau `dojang-cinturo` → un id (`101`) o `null`. `llegirCinturo()` (si no és un número → `null`) + `useEffect` que desa dins `try/catch`. Props `cinturo` + `onCanviarCinturo` → `IniciPage` (veure `inici.md`).
- Fase 7 · Fotos: clau `dojang-fotos` → `{ "52": "data:image/jpeg;base64,…" }` (una per tècnica). `llegirFotos()` descarta el que no sigui una imatge. A diferència de la resta, es desa dins `canviarFoto(id, foto | null)` i no amb un `useEffect`: si `localStorage` és ple retorna `false`, no canvia l'estat i el detall mostra el missatge d'espai.
