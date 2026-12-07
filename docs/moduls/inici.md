# Mòdul: Inici (el meu examen)

- Ruta: `/inici`
- Fitxers: `src/pages/IniciPage.tsx` + `IniciPage.css`, `src/App.tsx` (cinturó objectiu i filtres), `src/components/EstatCarrega.tsx`, `src/components/FranjaCinturo.tsx` + `.css`, `src/components/IndicadorRequisits.tsx` + `.css`
- Estat: validat al navegador i a l'emulador (Fase 6, gups, Fase 8 i disseny de la Fase 9: logotip, cinturó i progrés)

## Què fa
- Barra de títol amb el logotip "DOJANG 도장" (`src/assets/dojang-header.webp`, `alt="Dojang"`; des del 04/12, abans `dojang-text.svg`) en lloc del text "Inici"; mida a `IniciPage.css`.
- `IonSelect` "El meu proper examen" amb els cinturons de l'API. Sense cinturó triat: "Tria el teu proper examen per veure què et cal saber."
- Targeta **Requisits** amb el cinturó dibuixat a dalt (`FranjaCinturo`: color i costures; barres daurades als Dans; colors per id amb `estilCinturo()` a `data/dojang.ts`), sense capçalera des del 04/12 (ni el nom del cinturó, que ja diuen el desplegable i la franja, ni el títol "Requisits", que ja diu l'indicador), una fila amb el text a l'esquerra ("Camí al cinturó X" o "Camí al 1r Dan"; "EN PROGRÉS" en gris o "COMPLETAT ✓" en verd `success` quan tot està dominat; "Et falten N requisits" mentre en falti algun) i l'**indicador de requisits** a la dreta (cercle complet de 120px del color del cinturó, amb el número i "REQUISITS COMPLETATS" a dins), i, només als Dans, el bloc "CONDICIONS DE L'EXAMEN" (subtítol petit en majúscules i gris, sense separador) amb una llista de punts (un paràgraf per cada tros separat per " · "). Des del 04/12 només els Dans porten requisits en text; als gups el camp és buit i no surt cap paràgraf.
- **Indicador de requisits** (`components/IndicadorRequisits.tsx` + `.css`, des del 04/12): mig cercle SVG del color del cinturó (`estilCinturo()`) amb la part dominada i "18/72 requisits" al mig. Total = tècniques + poomsaes del cinturó (`detall.tecniques` i `detall.poomsaes`); dominats = les que hi ha a `tecniquesDominades` i `poomsaesDominades`. Sense dependències: l'arc fa `pathLength="100"` i el percentatge es pinta amb `stroke-dasharray`; amb 0 dominats només es veu l'arc gris. Text alternatiu "18 de 72 requisits dominats".
- Les llistes **Tècniques** i **Poomsaes** tenen el títol fora de la caixa, sobre el fons beix i en negreta (`<h2 className="titol-llista">`, classe global d'`App.css`, des del 04/12; abans era un `IonListHeader` dins la caixa).
- Llista **Tècniques**: una fila per categoria amb la icona, el nom, la traducció i el progrés amb una barra (`IonProgressBar`, negra; blava si estan totes) i el text "3 de 18 dominades". Només surten les categories que té el cinturó. Tocar-ne una aplica a Tècniques la categoria i l'examen (aquest cinturó) i hi navega.
- Llista **Poomsaes**: les del cinturó, amb ✓ si està dominada i "Obligatòria" a la que ho és.

## Dades i estat
- Font de dades: API. En obrir: `fetchCinturons()`, `fetchCategories()`, `fetchTecniques()` i `fetchPoomsaes()` en paral·lel. En triar cinturó: només `fetchCinturo(id)`.
- `useState`: `cinturons`, `categories`, `tecniques`, `poomsaes`, `loading`, `error`, `detall` (el cinturó triat), `loadingDetall`, `errorDetall`.
- Props (d'`App.tsx`): `cinturo` + `onCanviarCinturo`, `tecniquesDominades`, `poomsaesDominades`, `onAplicarFiltres(categoria, examen)` (examen = id del cinturó).
- `useEffect`: `loadDades` en obrir · `loadDetall` cada cop que canvia `cinturo`.
- `reintentar()`: el "Torna-ho a provar" principal repeteix les dues càrregues (Fase 8: sense connexió fallen totes dues i abans calia prémer el botó dos cops).
- `useMemo`: `progres` (per categoria, amb les `tecniques` del cinturó i les dominades).

## Estats de la UI
- Loading: `EstatCarrega` "Carregant…" i, en triar cinturó, "Carregant els requisits…".
- Buit: el text de "Tria el teu proper examen…". Si el cinturó no té tècniques o poomsaes (07/12): "Aquest examen no té cap tècnica." / "…cap poomsae." sota el títol.
- Els requisits només es pinten si `detall.id === cinturo` (07/12): si es canvia de cinturó ràpid, no surt la resposta de l'anterior.
- Error: `EstatCarrega` amb el missatge del servei i "Torna-ho a provar" (cada càrrega té el seu). Si el cinturó desat ja no existeix: "…: no existeix." i es pot triar un altre cinturó.

## Decisions i notes
- Gups (29/11) · 7 cinturons: Groc, Taronja, Verd, Blau, Vermell (programa del club, pendent de revisar) i 1r i 2n Dan. Les poomsaes dels gups són totes fins a la seva, sense obligatòria.
- El progrés i el filtre Examen fan servir la mateixa llista (`tecniques` del cinturó), així que sempre quadren. A la Fase 6 es feia amb un camp `grau` del cinturó, que s'ha tret en afegir els gups.
- Les poomsaes no tenen detall: les files no es poden tocar.
- La navegació és un `routerLink="/tecniques"` amb `onClick` que fixa els filtres abans de canviar de tab.
