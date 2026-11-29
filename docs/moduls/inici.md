# Mòdul: Inici (el meu examen)

- Ruta: `/inici`
- Fitxers: `src/pages/IniciPage.tsx`, `src/App.tsx` (cinturó objectiu i filtres), `src/components/EstatCarrega.tsx`
- Estat: validat al navegador i a l'emulador (Fase 6)

## Què fa
- `IonSelect` "El meu proper examen" amb els cinturons de l'API. Sense cinturó triat: "Tria el teu proper examen per veure què et cal saber."
- Targeta **Requisits** amb el nom del cinturó i els requisits (un paràgraf per cada tros separat per " · ").
- Llista **Tècniques**: una fila per categoria amb la icona, el nom, la traducció i el progrés "3 de 18 dominades" (en verd si estan totes). Només surten les categories que té el cinturó. Tocar-ne una aplica a Tècniques la categoria i el grau del cinturó i hi navega.
- Llista **Poomsaes**: les del cinturó, amb ✓ si està dominada i "Obligatòria" a la que ho és.

## Dades i estat
- Font de dades: API. En obrir: `fetchCinturons()`, `fetchCategories()`, `fetchTecniques()` i `fetchPoomsaes()` en paral·lel. En triar cinturó: només `fetchCinturo(id)`.
- `useState`: `cinturons`, `categories`, `tecniques`, `poomsaes`, `loading`, `error`, `detall` (el cinturó triat), `loadingDetall`, `errorDetall`.
- Props (d'`App.tsx`): `cinturo` + `onCanviarCinturo`, `tecniquesDominades`, `poomsaesDominades`, `onAplicarFiltres(categoria, grau)`.
- `useEffect`: `loadDades` en obrir · `loadDetall` cada cop que canvia `cinturo`.
- `useMemo`: `progres` (per categoria, amb les `tecniques` del cinturó i les dominades).

## Estats de la UI
- Loading: `EstatCarrega` "Carregant…" i, en triar cinturó, "Carregant els requisits…".
- Buit: el text de "Tria el teu proper examen…".
- Error: `EstatCarrega` amb el missatge del servei i "Torna-ho a provar" (cada càrrega té el seu). Si el cinturó desat ja no existeix: "…: no existeix." i es pot triar un altre cinturó.

## Decisions i notes
- Fase 6 · El cinturó porta el camp `grau` a l'API (opció a): és el valor que rep el filtre "Examen" de Tècniques. Quan s'hi afegeixin els gups, caldrà decidir-ne el grau (ara `0` vol dir "Tots").
- El progrés es compta amb la llista `tecniques` del cinturó; la navegació aplica `grau`. Amb les dades actuals és el mateix conjunt (grau acumulatiu).
- Les poomsaes no tenen detall: les files no es poden tocar.
- La navegació és un `routerLink="/tecniques"` amb `onClick` que fixa els filtres abans de canviar de tab.
