# Mòdul: Poomsaes

- Ruta: `/poomsaes`
- Fitxers: `src/pages/PoomsaesPage.tsx` + `.css` (franja del cinturó a 22.5px, un 25 % més prima que a Inici), `src/components/FranjaCinturo.tsx`, `src/data/dojang.ts`, `src/components/BotoDomino.tsx`, `src/components/EstatCarrega.tsx`
- Estat: validat al navegador i a l'emulador, també offline (Fase 5)

## Què fa
- Una `IonCard` per poomsae (Taegeuk 1–8 i Koryo), amb la franja del cinturó al qual pertany a dalt (`FranjaCinturo`, la d'Inici) i el cinturó i el coreà com a subtítol ("Groc · 태극 1장 (taegeuk il jang)"). El cinturó ve de l'API (camp `cinturo` de la poomsae; el nom, amb `nomCinturo()` de `data/dojang.ts`): Il Jang Groc · Ee i Sam Taronja · Sa i Oh Verd · Yuk Blau · Chil Vermell · Pal 1r Dan · Koryo 2n Dan. Nom com a títol (amb ✓ verda si està dominada) i significat ("Keon · cel i llum").
- Botons `BotoDomino` i `BotoVideo` en una sola fila (cadascun el 48 % de l'amplada, `.poomsae-botons`), arrodonits als extrems (`--border-radius: 999px` als CSS propis `BotoDomino.css` i `BotoVideo.css`; també al detall). Sense connexió, l'avís del vídeo va a sota a tota l'amplada.
- Botó `BotoDomino` "La domino" / "No la domino" + toast "Marcada com a dominada" / "Treta de les dominades".
- Les poomsaes no tenen detall (decisió de `05-ux.md`).

## Dades i estat
- Font de dades: API, `fetchPoomsaes()`.
- `useState`: `poomsaes`, `loading` (comença a `true`), `error`, `missatgeToast`.
- `useEffect`: carrega en obrir la pàgina.
- Props: `poomsaesDominades` i `onToggleDominada` (de `App.tsx`, veure `persistencia.md`).

## Estats de la UI
- Loading: spinner + "Carregant poomsaes…".
- Error: missatge en vermell + "Torna-ho a provar".
- Buit (l'API no retorna cap poomsae): "Encara no hi ha cap poomsae." (07/12).
- Camps buits: no surten (p. ex. sense hangul, no hi ha subtítol).

## Decisions i notes
- Fase 7 · Botó "Vídeo" (`BotoVideo`; abans "Veure el vídeo") a cada targeta, amb les mateixes regles que al detall · avís de connexió sota el títol. Vibració en marcar "La domino" (dins `BotoDomino`).
