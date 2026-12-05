# 06 · Convencions de codi i estils

> Basades en el codi de classe (`docs/02-arquitectura.md`). Si hi ha contradicció, mana l'estil de classe.

## Codi
- Indentació homogènia: abans de cada commit, `npm run lint:fix` (Prettier + ESLint de la plantilla de classe).
- Un component per fitxer: `export default function NomPage() { … }` (estil RenfeLiveMap), props amb `interface NomPageProps`.
- Pàgines a `src/pages/` amb el sufix `Page` (`SearchPage.tsx`); components a `src/components/` en PascalCase; API a `src/services/xxxService.ts`; interfícies a `src/types/`.
- Noms en camelCase. Els **patrons de classe en anglès**, igual que a classe: `load*` (càrregues amb loading/error, com `loadTrains`), `fetch*` (servei), `toggle*`, `on*` (props de callback), `takePhoto`, `loading`, `error`, `query`. Els **noms del domini en català**, com l'app, les rutes i les classes CSS (a classe també: `.cronometre`): `tecniques`, `cinturo`, `IniciPage`, `BotoDomino`, `llegirFotos`, `titolCami`. Decisió del 05/12: es documenta el que ja fa el codi en lloc de reanomenar-lo tot a l'entrega. Textos de la UI i comentaris en català.
- 2 espais, cometes simples, punt i coma. Sense `any`.
- Funcions curtes. Si una pàgina creix massa, extreure components reutilitzables.
- Sense codi mort, sense `console.log` oblidats, sense imports no usats.
- **Comentaris estratègics**: una línia que expliqui el *perquè* en punts no evidents (crides API, gestió de permisos, efectes). No comentar l'obvi.

## Estils (CSS)
- Colors i valors globals a `src/theme/variables.css` (variables Ionic).
- CSS de cada pàgina/component al seu fitxer, agrupat per blocs amb un comentari de secció:
  ```css
  /* === Capçalera === */
  /* === Llistat === */
  ```
- Prioritzar components i utilitats d'Ionic (`ion-padding`, `color`, `expand`…) abans que CSS propi.
- Res d'estils en línia (`style={{…}}`): sempre una classe a la fulla CSS de la pàgina.
- Noms de classes en català i descriptius, com a classe (`.cronometre`, `.boto-crono`).
- **Zero estils no utilitzats**: en eliminar un component o classe, eliminar-ne els estils. Revisar a la Fase 8.
- Eliminar fitxers i estils del template inicial (`Tab1`, `ExploreContainer`, etc.) quan ja no es facin servir.

## Git
- Commit al final de cada tasca validada, missatge clar en català: `feat: llistat amb cerca`, `fix: error sense connexió`, `docs: actualitza seguiment`.
- Mai pujar `node_modules/`, `dist/`, builds d'Android ni `.env`.
