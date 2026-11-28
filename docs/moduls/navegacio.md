# Mòdul: Navegació (tabs i rutes)

- Ruta: `/inici`, `/tecniques`, `/tecniques/:id`, `/poomsaes`, `/corea` (`/` → `/inici`)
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
- De moment cap. A partir de la Fase 4, l'estat compartit (dominades, cinturó, `online`) viurà a `App.tsx` i es passarà per props.

## Estats de la UI
- Les pàgines només tenen capçalera i un text provisional ("Aquí hi haurà…").

## Decisions i notes
- Fase 2 · `TecniquesPage` té un botó **provisional**, "Veure la tècnica 1", per provar la ruta de detall a l'emulador. A la Fase 3 el substitueix el llistat.
- Fase 2 · Al `App.tsx` només hi ha els CSS d'Ionic que importa RenfeLiveMap; sense la paleta fosca.
