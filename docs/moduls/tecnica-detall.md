# Mòdul: Detall de tècnica

- Ruta: `/tecniques/:id`
- Fitxers: `src/pages/TecnicaDetallPage.tsx`, `src/components/EstatCarrega.tsx`, `src/data/dojang.ts`
- Estat: validat al navegador i a l'emulador (Fases 3 i 4)

## Què fa
- Targeta amb la categoria i l'examen ("Sogui · 1r Dan"), el nom RFET, el coreà "한글 (fonètica)" i la traducció. Les línies buides no surten.
- Botó **La domino** (verd) / **Ja no la domino** (gris, contorn), component `components/BotoDomino.tsx` (compartit amb Poomsaes des de la Fase 5). En tocar-lo, `IonToast` d'1,5 s: "Marcada com a dominada" / "Treta de les dominades".
- El títol de la barra és el nom de la tècnica. Botó "Enrere" (`defaultHref="/tecniques"`).

## Dades i estat
- Font de dades: API, `fetchTecnica(id)` + `fetchCategories()` en paral·lel (calen per mostrar el nom de la categoria).
- `useParams()` → `id` → `Number(id)`.
- `useState`: `tecnica`, `categories`, `loading` (comença a `true`), `error`, `missatgeToast`.
- Props: `tecniquesDominades` i `onToggleDominada` (de `App.tsx`, veure `persistencia.md`).
- `useEffect`: carrega quan canvia l'id.

## Estats de la UI
- Loading: spinner + "Carregant la tècnica…".
- Error: missatge en vermell + "Torna-ho a provar" + "Torna a Tècniques".
- Id que no és un enter positiu (`/tecniques/abc`): no es crida l'API; "No s'ha pogut carregar la tècnica: no existeix."
- Id que no existeix (`/tecniques/9999`): l'API respon 404 → el mateix missatge.

## Decisions i notes
- Fase 4 · `IonToast` (component d'Ionic, no vist a classe) aprovat per l'usuari per a la confirmació.
- Fase 7 · Botó "Veure el vídeo" (`BotoVideo`) sota "La domino": només surt si `video` no és buit; sense connexió, desactivat amb "Necessites connexió per veure el vídeo.". S'obre fora de l'app (`target="_blank"`). Avís de connexió (`AvisConnexio`) sota el títol. Vibració en marcar "La domino" (dins `BotoDomino`). Targeta "La meva foto" (`FotoTecnica`) sota el botó de vídeo (veure `natives.md`).
