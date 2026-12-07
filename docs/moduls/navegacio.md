# Mòdul: Navegació (tabs i rutes)

- Ruta: `/inici`, `/tecniques`, `/tecniques/:id`, `/poomsaes`, `/corea` (`/` → `/inici`; qualsevol altra ruta, `*` → `/inici`, des del 07/12)
- Fitxers: `src/App.tsx`, `src/pages/IniciPage.tsx`, `TecniquesPage.tsx`, `TecnicaDetallPage.tsx`, `PoomsaesPage.tsx`, `CoreaPage.tsx`
- Estat: validat al navegador i a l'emulador (Fase 2, 28/11)

## Què fa
`IonTabs` amb 4 pestanyes, igual que RenfeLiveMap:

| Tab | Ruta | Icona |
|---|---|---|
| Inici | `/inici` | `homeOutline` |
| Tècniques | `/tecniques` | `bodyOutline` |
| Poomsaes | `/poomsaes` | `footstepsOutline` |
| Coreà | `/corea` | `languageOutline` |

El detall `/tecniques/:id` llegeix l'`id` amb `useParams()` i té un `IonBackButton` amb `defaultHref="/tecniques"`, perquè l'usuari pugui tornar enrere encara que hi hagi arribat directament.

## Dades i estat
- `App.tsx` guarda l'estat compartit i el passa per props a les rutes: tècniques i poomsaes dominades (Fases 4 i 5, veure `persistencia.md`). A la Fase 6 s'hi afegiran el cinturó i els filtres de Tècniques, i a la Fase 7, `online`.

## Estats de la UI
- Tècniques, el detall, Poomsaes i Coreà ja tenen contingut (Fases 3–5). Inici encara té el text provisional ("Aquí hi haurà…") fins a la Fase 6.

## Decisions i notes
- Fase 3 · Tret el botó provisional "Veure la tècnica 1": ara s'arriba al detall des del llistat de Tècniques.
- Fase 2 · Al `App.tsx` només hi ha els CSS d'Ionic que importa RenfeLiveMap; sense la paleta fosca.
