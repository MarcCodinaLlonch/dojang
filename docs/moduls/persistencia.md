# Mòdul: Persistència (tècniques dominades)

- Ruta: — (estat global a `App.tsx`)
- Fitxers: `src/App.tsx`
- Estat: validat al navegador i a l'emulador (Fase 4)

## Què fa
Guarda quines tècniques domina l'usuari i ho manté encara que es tanqui l'app.

## Dades i estat
- Font de dades: `localStorage`, clau `dojang-tecniques-dominades` → array d'ids de tècnica (`[1, 5, 12]`).
- `useState` a `App.tsx` amb lectura mandrosa (`llegirTecniquesDominades`): `JSON.parse` dins `try/catch`. Si les dades estan malmeses o no són números, comença amb `[]`.
- `useEffect`: desa cada cop que canvia la llista, dins `try/catch` (si no hi ha espai, l'app continua amb l'estat en memòria).
- `toggleTecnicaDominada(id)`: afegeix o treu l'id (actualització immutable).
- Props: `tecniquesDominades` → `TecniquesPage` i `TecnicaDetallPage`; `onToggleDominada` → `TecnicaDetallPage`.

## Estats de la UI
- No té UI pròpia: es veu al botó "La domino" del detall, a la ✓ del llistat i al filtre "Només les que no domino".

## Decisions i notes
- Patró de TaskFlow (estat a `App.tsx` + props + `localStorage`).
- Es desen ids i no tècniques senceres: les dades sempre venen de l'API.
- Fase 5: poomsaes dominades (clau pròpia). Fase 6: cinturó objectiu i progrés a Inici. Fase 7: fotos.
