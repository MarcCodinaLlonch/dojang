# Seguiment del projecte

> Fitxer viu. L'agent l'actualitza a l'inici (pla) i al final (tancament) de cada sessió.
> Regla: cap fase es comença sense que el seu pla estigui escrit aquí i aprovat per l'usuari.

## Estat actual
- Fase: **2 — Estructura base** (Fases 0 i 1 tancades el 28/11)
- Última sessió: 1 (28/11)
- Proper pas: l'usuari valida la Fase 2 a `ionic serve` i a l'emulador → commit → planificar la Fase 3.

## Pla aprovat · Fase 2 (implementat, pendent de validar)
1. **Neteja de la plantilla**: esborrar `Home.tsx`, `Home.css`, `ExploreContainer.tsx/.css` i `App.test.tsx`. Treure de `App.tsx` els CSS opcionals que no es fan servir i la paleta fosca, com fa RenfeLiveMap. A `index.html`, títol "Dojang" i `lang="ca"`.
2. **Infraestructura de tests** (opció a, aprovada): treure `setupTests.ts`, `e2e/`, `playwright.config.ts`, `tsconfig.e2e.json`, el bloc `test` de `vite.config.ts` i els scripts `test*`/`typecheck:e2e`, i desinstal·lar les dependències de desenvolupament de tests.
3. **`App.tsx`**: `IonTabs` amb 4 tabs (Inici `/inici`, Tècniques `/tecniques`, Poomsaes `/poomsaes`, Coreà `/corea`), ruta de detall `/tecniques/:id` i `/` → `/inici`. Icones aprovades: `homeOutline`, `bodyOutline`, `footstepsOutline`, `languageOutline`.
4. **Pàgines buides** a `src/pages/`: `IniciPage`, `TecniquesPage`, `TecnicaDetallPage` (amb botó enrere i lectura de l'`id`), `PoomsaesPage` i `CoreaPage`. Cadascuna només amb capçalera i un text provisional, sense CSS fins que en calgui.
5. **`src/types/dojang.ts`**: les interfícies de `03-api.md`.
6. **`src/services/dojangService.ts`**: `API_URL`, `getJson<T>()` i les 8 funcions `fetchXxx()` de `03-api.md`.
7. **Docs**: `docs/moduls/navegacio.md` i `docs/moduls/servei-api.md`, i actualitzar el seguiment.
- Validació: `ionic serve` i emulador → es pot anar a les 4 tabs i a `/tecniques/1` i tornar enrere sense errors · `npm run lint` net.

## Fases
| # | Fase | Objectiu | Validació | Estat |
|---|---|---|---|---|
| 0 | Preparació | Entorn, projecte base, repo GitHub, docs, arquitectura revisada | App base al mòbil/emulador | ☑ |
| 1 | API i definició | Repositori `dojang-api` publicat a GitHub Pages amb dades mínimes (10 tècniques, 3 poomsaes, 1r Dan, números, 10 paraules). Revisar docs `01`–`05` | URL de l'API respon al navegador del mòbil | ☑ |
| 2 | Estructura base | Netejar plantilla, 4 tabs, rutes, pàgines buides, servei + tipus | Navegació completa sense errors | ☐ |
| 3 | Tècniques | Llistat + loading/error/buit + cerca + filtres (categoria, grau) + detall `/tecniques/:id` | Flux cerca → detall → enrere | ☐ |
| 4 | Persistència i estudi | "La domino" a `localStorage` + filtre "Només les que no domino" + Mode repàs | Tancar i reobrir conserva l'estat | ☐ |
| 5 | Poomsaes i Coreà | Les dues pàgines amb loading/error i Mode repàs a Coreà | Provat online i offline | ☐ |
| 6 | Inici | Desplegable de cinturó + requisits + progrés + navegació a Tècniques filtrat | Flux principal complet | ☐ |
| 7 | Natives | Network → provar al mòbil → Haptics → provar → Càmera + fotos → provar | Cada plugin provat al dispositiu | ☐ |
| 8 | Errors i permisos | Tot `docs/07-errors-i-proves.md`, AndroidManifest | Totes les proves OK | ☐ |
| 9 | Neteja i entrega | CSS sense sobrants, comentaris, `lint:fix`, README amb captures, APK a `apk/`, checklist, mail | `checklist-entrega.md` al 100% | ☐ |

En paral·lel durant tot el projecte (usuari): completar `../dojang-api/db.json` (hangul, fonètica, traducció, vídeos, gups) → `node generar.mjs` → push.

## Calendari orientatiu (entrega 10/12 23:59)
| Dies | Fases |
|---|---|
| 28-29/11 | 0 i 1 |
| 30/11-1/12 | 2 i 3 |
| 2-3/12 | 4 i 5 |
| 4-5/12 | 6 i 7 |
| 6-7/12 | 8 |
| 8-9/12 | 9 (marge d'un dia per imprevistos) |

**Abast tancat**: si una fase s'endarrereix, no s'hi afegeix res. Els extres de `01-idea.md` ("Fora d'abast") no es fan.

## Decisions preses
| Data | Decisió | Motiu |
|---|---|---|
| 28/11 | Idea: **Dojang** (tècniques i poomsaes de taekwondo segons el programa RFET) | Tema propi, l'usuari prepara examen de Dan |
| 28/11 | API pròpia de només lectura (`dojang-api`), sense claus | No hi ha API pública de taekwondo |
| 28/11 | Natives: Càmera, Haptics, Network · persistència `localStorage` | Encaixen amb el flux de l'app i amb l'estil de classe |
| 28/11 | API a GitHub Pages (JSON estàtics generats amb `generar.mjs`) | Fiable, CORS obert, sense límit de mida; My JSON Server té un límit d'uns 10 KB |
| 28/11 | Abast final: 4 tabs + 1 detall, Mode repàs, filtre "no domino" | Màxima nota sense riscos innecessaris |
| 28/11 | Vídeos com a enllaç extern (no inserits) | Evitar l'Error 153 de YouTube als WebView d'Android |
| 28/11 | `appId` `cat.dojang.app` · `appName` `Dojang` | Treure els valors per defecte de la plantilla abans del primer APK |
| 28/11 | `@capacitor/network` aprovat com a dependència (s'instal·la a la Fase 7) | Tercera nativa; no surt a classe |
| 28/11 | Sense miniatures de vídeo, només l'enllaç | Són imatges d'internet i sense connexió no es carregarien |

## Pendents
- [ ] Enviar correu al professor per confirmar que una API pròpia penjada és vàlida.
- [ ] Preguntar al professor de taekwondo el programa de gups.
- [ ] Completar hangul, fonètica, traducció i vídeos a `../dojang-api/db.json`.
- [ ] Afegir els gups del club a `cinturons`.

## Registre de sessions
<!-- Afegir a dalt de tot la sessió més recent -->
### Sessió 1 — 2026-11-28
- Pla aprovat:
  - **Bloc A (tancar Fase 0)**: revisar `00`, `01` i `02` per trobar contradiccions · decidir `appId`/`appName` (pendent de l'usuari) · corregir la versió de Capacitor a `02` i el nom de la carpeta de l'API a `seguiment.md` · l'usuari valida l'app base al mòbil o a l'emulador.
  - **Bloc B (inici Fase 1)**: revisar `../dojang-api/db.json` i `generar.mjs` contra el mínim de la fase · l'usuari publica `dojang-api` a GitHub Pages · revisar `03`, `04` i `05` amb la URL real.
- Fet: repositori `dojang` a GitHub amb el commit inicial (usuari) · revisats `00`, `01` i `02` · `appId` `cat.dojang.app` i `appName` `Dojang` (a `capacitor.config.ts`, `android/app/build.gradle`, `strings.xml` i `MainActivity.java` moguda a `cat/dojang/app/`) · Network afegit a `02` · miniatures de vídeo tretes de `01` · versió de Capacitor i nom de la carpeta de l'API corregits.
- Fet (Bloc A): l'usuari ha validat l'app base a l'emulador (al calaix surt "Dojang") → **Fase 0 tancada**.
- Fet (Bloc B): revisat `db.json` (84 tècniques, 9 poomsaes, 1r i 2n Dan, 10 números, 36 paraules, sense referències trencades) · omplertes `hangul`/`fonetica`/`traduccio` de les 11 tècniques de Sogui (esborrany, **pendent de revisar per l'usuari**) · treta la fila de cinturó `PENDENT` (no sortirà al desplegable fins que hi hagi els gups) · `generar.mjs` provat.
- Fet (Bloc B): `dojang-api` publicada a `https://marccodinallonch.github.io/dojang-api/api/` (l'usuari l'ha comprovada a l'emulador; respon 200 amb `Access-Control-Allow-Origin: *`, així que n'hi ha prou amb `fetch`) · URL real posada a `03-api.md` i al README de l'API · revisats `04` i `05`.
- Fet: decidit que sense vídeo el botó no surt, i ajustat el comportament sense connexió (sense desar dades de l'API) a `01`, `04` i `05` → **Fase 1 tancada**.
- Fet (Fase 2): pla aprovat i implementat (tasques 1–7). Esborrats la plantilla i els tests (fitxers, scripts, bloc `test` de `vite.config.ts`, entrades de Playwright a `.gitignore` i `eslint.config.js`, i 6 dependències de desenvolupament) · `App.tsx` amb 4 tabs i detall · 5 pàgines provisionals · `types/dojang.ts` · `services/dojangService.ts` · `index.html` amb el títol Dojang i `lang="ca"` · docs `moduls/navegacio.md` i `moduls/servei-api.md` · `npm run lint` net i `npm run build` OK.
- Pendent: l'usuari valida la Fase 2 (navegador + emulador) · enviar el correu al professor sobre l'API (text redactat a la sessió 1).
- Problemes / notes (Fase 2):
  - L'ESLint de la plantilla exigeix el tipus de retorn a les funcions exportades (el codi de classe no el posa). Afegit `: React.JSX.Element` a les pàgines i anotat a `02-arquitectura.md`.
  - El servei no té funció de transformació (`parseFeed`), perquè els JSON de la nostra API ja tenen el format dels tipus. Anotat a `moduls/servei-api.md`.
  - El botó "Veure la tècnica 1" de `TecniquesPage` és provisional: s'ha de treure a la Fase 3.
- Problemes / notes:
  - Risc per a la Fase 7: `webPath` de la càmera és temporal i el `localStorage` té un límit d'uns 5 MB. Caldrà fer fotos de qualitat baixa i mostrar un error si no hi ha espai.
  - Fase 2: treure les restes de tests de la plantilla (`App.test.tsx`, `e2e/`, `playwright.config.ts`, `typecheck:e2e` a l'script `lint`).

### Sessió N — AAAA-MM-DD
- Pla aprovat: …
- Fet: …
- Pendent: …
- Problemes / notes: …
