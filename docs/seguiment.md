# Seguiment del projecte

> Fitxer viu. L'agent l'actualitza a l'inici (pla) i al final (tancament) de cada sessió.
> Regla: cap fase es comença sense que el seu pla estigui escrit aquí i aprovat per l'usuari.

## Estat actual
- Fase: **0 — Preparació**
- Última sessió: —
- Proper pas: instal·lar l'entorn (`GUIA-INICI.md`) i fer la Fase 0 amb l'agent.

## Fases
| # | Fase | Objectiu | Validació | Estat |
|---|---|---|---|---|
| 0 | Preparació | Entorn, projecte base, repo GitHub, docs, arquitectura revisada | App base al mòbil/emulador | ☐ |
| 1 | API i definició | Repositori `dojang-api` publicat a GitHub Pages amb dades mínimes (10 tècniques, 3 poomsaes, 1r Dan, números, 10 paraules). Revisar docs `01`–`05` | URL de l'API respon al navegador del mòbil | ☐ |
| 2 | Estructura base | Netejar plantilla, 4 tabs, rutes, pàgines buides, servei + tipus | Navegació completa sense errors | ☐ |
| 3 | Tècniques | Llistat + loading/error/buit + cerca + filtres (categoria, grau) + detall `/tecniques/:id` | Flux cerca → detall → enrere | ☐ |
| 4 | Persistència i estudi | "La domino" a `localStorage` + filtre "Només les que no domino" + Mode repàs | Tancar i reobrir conserva l'estat | ☐ |
| 5 | Poomsaes i Coreà | Les dues pàgines amb loading/error i Mode repàs a Coreà | Provat online i offline | ☐ |
| 6 | Inici | Desplegable de cinturó + requisits + progrés + navegació a Tècniques filtrat | Flux principal complet | ☐ |
| 7 | Natives | Network → provar al mòbil → Haptics → provar → Càmera + fotos → provar | Cada plugin provat al dispositiu | ☐ |
| 8 | Errors i permisos | Tot `docs/07-errors-i-proves.md`, AndroidManifest | Totes les proves OK | ☐ |
| 9 | Neteja i entrega | CSS sense sobrants, comentaris, `lint:fix`, README amb captures, APK a `apk/`, checklist, mail | `checklist-entrega.md` al 100% | ☐ |

En paral·lel durant tot el projecte (usuari): completar `api-dojang/db.json` (hangul, fonètica, traducció, vídeos, gups) → `node generar.mjs` → push.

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

## Pendents
- [ ] Enviar correu al professor per confirmar que una API pròpia penjada és vàlida.
- [ ] Preguntar al professor de taekwondo el programa de gups.
- [ ] Completar hangul, fonètica, traducció i vídeos a `api-dojang/db.json`.
- [ ] Afegir els gups del club a `cinturons`.

## Registre de sessions
<!-- Afegir a dalt de tot la sessió més recent -->
### Sessió N — AAAA-MM-DD
- Pla aprovat: …
- Fet: …
- Pendent: …
- Problemes / notes: …
