# Mòdul: Detall de tècnica

- Ruta: `/tecniques/:id`
- Fitxers: `src/pages/TecnicaDetallPage.tsx` + `.css`, `src/components/EstatCarrega.tsx`, `src/data/dojang.ts`
- Estat: validat al navegador i a l'emulador (Fases 3 i 4)

## Què fa
- Targeta amb la categoria i l'examen ("Sogui · 1r Dan"), el nom RFET, el coreà "한글 (fonètica)", la traducció i, a sota, la imatge de la tècnica si en té (`API_URL + imatge`, estils a `TecnicaDetallPage.css`). Les línies buides no surten.
- Botó **La domino** (fons blanc, vora fina, text negre) / **No la domino** (sòlid negre), estil base `.boto-app` d'`App.css` i el negre de dominada a `BotoDomino.css`, al final de la targeta, sota la imatge (des del 04/12; abans anava sota la targeta), component `components/BotoDomino.tsx` (compartit amb Poomsaes des de la Fase 5). En tocar-lo, `IonToast` d'1,5 s: "Marcada com a dominada" / "Treta de les dominades".
- El títol de la barra és el nom de la tècnica. Botó "Enrere" (`defaultHref="/tecniques"`).

## Dades i estat
- Font de dades: API, `fetchTecnica(id)` + `fetchCategories()` en paral·lel (calen per mostrar el nom de la categoria).
- `useParams()` → `id` → `Number(id)`.
- `useState`: `tecnica`, `categories`, `loading` (comença a `true`), `error`, `missatgeToast`, `errorImatge` (es reinicia a cada càrrega).
- Props: `tecniquesDominades` i `onToggleDominada` (de `App.tsx`, veure `persistencia.md`).
- `useEffect`: carrega quan canvia l'id.

## Estats de la UI
- Loading: spinner + "Carregant la tècnica…".
- Error: missatge en vermell + "Torna-ho a provar" + "Torna a Tècniques".
- Id que no és un enter positiu (`/tecniques/abc`): no es crida l'API; "Aquesta tècnica no existeix." + "Torna a Tècniques", sense "Torna-ho a provar" (no serviria de res).
- Id que no existeix (`/tecniques/9999`): l'API respon 404 → el mateix missatge i el mateix botó (07/12).
- Imatge que no es pot carregar (p. ex. sense connexió): `onError` → "No s'ha pogut carregar la imatge." en lloc de la imatge trencada.

## Decisions i notes
- Fase 4 · `IonToast` (component d'Ionic, no vist a classe) aprovat per l'usuari per a la confirmació. Surt a sobre de la barra de tabs (`positionAnchor="barra-tabs"`).
- Fase 7 · Botó "Vídeo" (`BotoVideo`; abans "Veure el vídeo") sota la targeta: només surt si `video` no és buit; sense connexió, desactivat amb "Necessites connexió per veure el vídeo.". S'obre fora de l'app (`target="_blank"`). Avís de connexió (`AvisConnexio`) sota el títol. Vibració en marcar "La domino" (dins `BotoDomino`). Targeta "La meva foto" (`FotoTecnica`) sota el botó de vídeo (veure `natives.md`).
