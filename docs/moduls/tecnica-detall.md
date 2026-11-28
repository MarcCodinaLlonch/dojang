# Mòdul: Detall de tècnica

- Ruta: `/tecniques/:id`
- Fitxers: `src/pages/TecnicaDetallPage.tsx`, `src/components/EstatCarrega.tsx`, `src/data/dojang.ts`
- Estat: validat al navegador i a l'emulador (Fase 3)

## Què fa
- Targeta amb la categoria i l'examen ("Sogui · 1r Dan"), el nom RFET, el coreà "한글 (fonètica)" i la traducció. Les línies buides no surten.
- El títol de la barra és el nom de la tècnica. Botó "Enrere" (`defaultHref="/tecniques"`).

## Dades i estat
- Font de dades: API, `fetchTecnica(id)` + `fetchCategories()` en paral·lel (calen per mostrar el nom de la categoria).
- `useParams()` → `id` → `Number(id)`.
- `useState`: `tecnica`, `categories`, `loading` (comença a `true`), `error`.
- `useEffect`: carrega quan canvia l'id.

## Estats de la UI
- Loading: spinner + "Carregant la tècnica…".
- Error: missatge en vermell + "Torna-ho a provar" + "Torna a Tècniques".
- Id que no és un enter positiu (`/tecniques/abc`): no es crida l'API; "No s'ha pogut carregar la tècnica: no existeix."
- Id que no existeix (`/tecniques/9999`): l'API respon 404 → el mateix missatge.

## Decisions i notes
- Fase 4: botó "La domino" / "Ja no la domino". Fase 7: foto (Càmera), vibració (Haptics) i botó de vídeo (només si `video` no és buit; desactivat sense connexió).
