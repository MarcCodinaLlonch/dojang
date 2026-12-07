# Mòdul: Coreà (números i diccionari)

- Ruta: `/corea`
- Fitxers: `src/pages/CoreaPage.tsx` + `.css` (taula dels números amb degradat blau, classe `corea-nombres`), `src/components/EstatCarrega.tsx`, `src/data/dojang.ts` (`GRUPS_VOCABULARI`, `textCorea`)
- Estat: validat al navegador i a l'emulador, també offline (Fase 5)

## Què fa
- Interruptor **Mode repàs** a dalt, en un bloc blanc arrodonit (`llista-bloc`, com els filtres de Tècniques).
- Els títols **Compta fins a 10** i **Diccionari** van fora de la caixa, sobre el fons beix i en negreta (`titol-llista` d'`App.css`, com a Inici; des del 04/12).
- **Compta fins a 10** (`IonCard` sense capçalera, `.corea-bloc`; el marge lateral de les targetes el treu `App.css` per a tota l'app): taula blanca (`IonGrid`) de 3 columnes (Nº | coreà propi | sino-coreà): capçalera petita en gris, files separades per una ratlla fina i, a cada cel·la, el hangul gran amb la fonètica petita en gris a sota (`cellaCorea()`). En Mode repàs, un "?" en gris clar. Des del 04/12 (abans, fons amb degradat blau).
- **Diccionari** (`IonList` amb `llista-bloc`, ja no dins una targeta): les 36 paraules agrupades (`IonItemGroup` + `IonItemDivider`, amb el nom del grup en negreta i fosc, `.corea-grup`) en Al dojang, Tècniques, Nivells, Direccions i Parts del cos. Cada paraula: nom, 한글 (fonètica) i significat.
- **Mode repàs** (decisió B-a, afecta les dues targetes): als números només es veu la xifra (les columnes coreanes mostren "?"); al diccionari, només el nom. Tocar una fila la destapa o la tapa. En desactivar-lo, es tornen a tapar totes. Text d'ajuda "Toca una targeta per veure'n la traducció.".

## Dades i estat
- Font de dades: API, `fetchNombres()` + `fetchVocabulari()` en paral·lel.
- `useState`: `nombres`, `vocabulari`, `loading` (comença a `true`), `error`, `modeRepas`, `revelades` (claus `nombre-3` / `paraula-7`).
- `useMemo`: `grups` (paraules per tipus; els grups buits no surten).
- No es desa res: el Mode repàs es desactiva en tornar a obrir l'app.

## Estats de la UI
- Loading: spinner + "Carregant el coreà…".
- Error: missatge en vermell + "Torna-ho a provar".
- Buit (07/12): sota cada títol, "Encara no hi ha cap número." / "Encara no hi ha cap paraula." en lloc de la taula o la llista buides.

## Decisions i notes
- Fase 5 · Números amb `IonGrid` (component d'Ionic, sense CSS propi) — decisió A-a.
- Els títols dels grups són a `data/dojang.ts` perquè l'API només dona el codi del tipus (`dojang`, `cos`…). Si arriba un tipus nou, no surt fins que s'afegeixi a `GRUPS_VOCABULARI`.
