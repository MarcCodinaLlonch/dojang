# Mòdul: Poomsaes

- Ruta: `/poomsaes`
- Fitxers: `src/pages/PoomsaesPage.tsx`, `src/components/BotoDomino.tsx`, `src/components/EstatCarrega.tsx`
- Estat: validat al navegador i a l'emulador, també offline (Fase 5)

## Què fa
- Una `IonCard` per poomsae (Taegeuk 1–8 i Koryo): coreà "태극 1장 (taegeuk il jang)" com a subtítol, nom com a títol (amb ✓ verda si està dominada) i significat ("Keon · cel i llum").
- Botó `BotoDomino` "La domino" / "Ja no la domino" + toast "Marcada com a dominada" / "Treta de les dominades".
- Les poomsaes no tenen detall (decisió de `05-ux.md`).

## Dades i estat
- Font de dades: API, `fetchPoomsaes()`.
- `useState`: `poomsaes`, `loading` (comença a `true`), `error`, `missatgeToast`.
- `useEffect`: carrega en obrir la pàgina.
- Props: `poomsaesDominades` i `onToggleDominada` (de `App.tsx`, veure `persistencia.md`).

## Estats de la UI
- Loading: spinner + "Carregant poomsaes…".
- Error: missatge en vermell + "Torna-ho a provar".
- Camps buits: no surten (p. ex. sense hangul, no hi ha subtítol).

## Decisions i notes
- Fase 7 · Botó "Veure el vídeo" (`BotoVideo`) a cada targeta, amb les mateixes regles que al detall · avís de connexió sota el títol. Vibració en marcar "La domino" (dins `BotoDomino`).
