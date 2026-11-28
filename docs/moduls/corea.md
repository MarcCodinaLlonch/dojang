# Mòdul: Coreà (números i diccionari)

- Ruta: `/corea`
- Fitxers: `src/pages/CoreaPage.tsx`, `src/components/EstatCarrega.tsx`, `src/data/dojang.ts` (`GRUPS_VOCABULARI`, `textCorea`)
- Estat: validat al navegador i a l'emulador, també offline (Fase 5)

## Què fa
- Interruptor **Mode repàs** a dalt.
- Targeta **Compta fins a 10**: `IonGrid` de 3 columnes (Nº | coreà propi | sino-coreà), p. ex. `1 | 하나 (hana) | 일 (il)`.
- Targeta **Diccionari**: les 36 paraules agrupades (`IonItemGroup` + `IonItemDivider`) en Al dojang, Tècniques, Nivells, Direccions i Parts del cos. Cada paraula: nom, 한글 (fonètica) i significat.
- **Mode repàs** (decisió B-a, afecta les dues targetes): als números només es veu la xifra (les columnes coreanes mostren "?"); al diccionari, només el nom. Tocar una fila la destapa o la tapa. En desactivar-lo, es tornen a tapar totes. Text d'ajuda "Toca una targeta per veure'n la traducció.".

## Dades i estat
- Font de dades: API, `fetchNombres()` + `fetchVocabulari()` en paral·lel.
- `useState`: `nombres`, `vocabulari`, `loading` (comença a `true`), `error`, `modeRepas`, `revelades` (claus `nombre-3` / `paraula-7`).
- `useMemo`: `grups` (paraules per tipus; els grups buits no surten).
- No es desa res: el Mode repàs es desactiva en tornar a obrir l'app.

## Estats de la UI
- Loading: spinner + "Carregant el coreà…".
- Error: missatge en vermell + "Torna-ho a provar".

## Decisions i notes
- Fase 5 · Números amb `IonGrid` (component d'Ionic, sense CSS propi) — decisió A-a.
- Els títols dels grups són a `data/dojang.ts` perquè l'API només dona el codi del tipus (`dojang`, `cos`…). Si arriba un tipus nou, no surt fins que s'afegeixi a `GRUPS_VOCABULARI`.
