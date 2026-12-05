# CLAUDE.md — Dojang · Projecte Final PMDM (Ionic React + Capacitor + Android)

**Dojang**: app per consultar i repassar les tècniques, poomsaes i vocabulari coreà del programa d'examen de taekwondo (RFET), fins a 2n Dan. 4 tabs (Inici · Tècniques · Poomsaes · Coreà) + detall de tècnica. API pròpia `dojang-api` (GitHub Pages). Natives: Càmera, Haptics, Network. **Abast tancat**: `docs/01-idea.md`.

Aquest fitxer és el punt d'entrada. És curt a propòsit: tota la informació detallada viu a `docs/`.
Llegeix SEMPRE, a l'inici de cada sessió: aquest fitxer → `docs/seguiment.md` → els docs de la fase actual.

## Regles d'or (no negociables)
1. **Fer només el que es demana.** Ni funcionalitats extra, ni llibreries noves, ni refactors no demanats.
2. **Seguir l'estil i l'arquitectura de classe** (`docs/02-arquitectura.md`). Si un patró no surt al codi de classe, no l'introdueixis sense preguntar.
3. **Cap dependència nova** (npm) sense aprovació explícita de l'usuari. Ni llibreries d'estat, ni de UI, ni axios si a classe es fa amb fetch.
4. **Planifica abans de tocar codi.** Per a cada fase: proposa el pla a `docs/seguiment.md`, espera el "d'acord" de l'usuari i només llavors implementa.
5. **Permisos: exactament els necessaris**, ni un més ni un menys (`docs/04-natives-i-permisos.md`).
6. **Cap pantalla en blanc**: tota crida API i tot plugin natiu amb loading + try/catch + missatge visible (`docs/07-errors-i-proves.md`).
7. **Demanar a l'API només el que es mostra** (paràmetres `limit`, `fields`/`select`, paginació).
8. **Codi net**: ben indentat, noms entenedors, comentaris estratègics i breus (no a cada línia). Si s'elimina un component o classe, s'eliminen també els seus estils.
9. **Documentació viva**: si canvia una decisió, s'actualitza el doc corresponent en el mateix pas.
10. **Tancament de sessió obligatori**: en acabar, actualitza `docs/seguiment.md` (fet, pendent, decisions, problemes).

## Mapa de documentació
| Doc | Contingut |
|---|---|
| `docs/00-enunciat.md` | Requisits, rúbrica i notes del professor (font de veritat) |
| `docs/01-idea.md` | Idea del projecte, pantalles i flux |
| `docs/02-arquitectura.md` | Estructura de carpetes i patrons extrets del codi de classe |
| `docs/03-api.md` | API, endpoints, camps, gestió d'errors |
| `docs/04-natives-i-permisos.md` | Plugins Capacitor, ús dins l'app i permisos |
| `docs/05-ux.md` | Pantalles, navegació, textos, criteris d'usabilitat |
| `docs/06-codi-i-estils.md` | Convencions de codi, comentaris i CSS |
| `docs/07-errors-i-proves.md` | Casos d'error i pla de proves al dispositiu |
| `docs/08-entorn-i-build.md` | Instal·lació, sync, generar APK |
| `docs/agents.md` | Com treballem amb agents (protocol de sessió) |
| `docs/seguiment.md` | Fases, estat actual, registre de sessions, pendents |
| `docs/checklist-entrega.md` | Checklist final abans d'entregar |
| `docs/captures/` | Captures de l'app per al README |
| `docs/moduls/*.md` | Un doc per mòdul/pantalla, mantingut per l'agent |

## Stack (igual que a classe)
Ionic React 9 · React 19 · React Router 6 · Capacitor 8.6 · Vite · TypeScript. Plantilla `blank` amb les tabs fetes a mà a `App.tsx`.
`pages/` + `components/` + `services/` (API) + `types/` (interfícies) · loading/error amb `useState` + `try/catch/finally` · estat compartit a `App.tsx` per props · persistència `localStorage` · UI i comentaris en català.
Patrons concrets amb exemples: `docs/02-arquitectura.md`. Codi de referència de classe: `../referencia-classe/` (RenfeLiveMap i TaskFlow) — consultar l'estil, **mai copiar funcionalitats**.

## Comandes habituals
```bash
npm run lint:fix            # formata (Prettier) i revisa (ESLint) abans de cada commit
ionic serve                 # desenvolupament al navegador
ionic build                 # compila la web a dist/
npx cap sync android        # copia web + plugins al projecte Android (després d'instal·lar plugins o abans de provar al mòbil)
npx cap open android        # obre Android Studio
```

## Context fix
- Entrega: **10/12/2026 23:59** per mail (URL GitHub + APK + observacions + `docs/`).
- APK final a la carpeta `apk/` de l'arrel del projecte.
- Codi de referència de classe (NO forma part del repo): `../referencia-classe/`.
