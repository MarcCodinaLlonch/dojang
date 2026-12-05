# Seguiment del projecte

> Fitxer viu. L'agent l'actualitza a l'inici (pla) i al final (tancament) de cada sessió.
> Regla: cap fase es comença sense que el seu pla estigui escrit aquí i aprovat per l'usuari.

## Estat actual
- Fase: **9 — Disseny i ajustos** (Fases 0–8 tancades el 29/11, per davant del calendari)
- Última sessió: 5 (04/12): imatges de les tècniques a l'API i al detall. Sessió 4 (30/11): Fets i validats: icona, pantalla de càrrega, logotip, Montserrat, Bloc 1 (tema global) i Bloc 2 (Inici).
- Proper pas: Bloc 3 (Tècniques i detall: hangul protagonista, mostra del color del cinturó, filtres ordenats) i Bloc 4 (Poomsaes i Coreà), amb el criteri de senzillesa. Després, els ajustos que decideixi l'usuari.

## Fases
| # | Fase | Objectiu | Validació | Estat |
|---|---|---|---|---|
| 0 | Preparació | Entorn, projecte base, repo GitHub, docs, arquitectura revisada | App base al mòbil/emulador | ☑ |
| 1 | API i definició | Repositori `dojang-api` publicat a GitHub Pages amb dades mínimes (10 tècniques, 3 poomsaes, 1r Dan, números, 10 paraules). Revisar docs `01`–`05` | URL de l'API respon al navegador del mòbil | ☑ |
| 2 | Estructura base | Netejar plantilla, 4 tabs, rutes, pàgines buides, servei + tipus | Navegació completa sense errors | ☑ |
| 3 | Tècniques | Llistat + loading/error/buit + cerca + filtres (categoria, grau) + detall `/tecniques/:id` | Flux cerca → detall → enrere | ☑ |
| 4 | Persistència i estudi | "La domino" a `localStorage` + filtre "Només les que no domino" + Mode repàs | Tancar i reobrir conserva l'estat | ☑ |
| 5 | Poomsaes i Coreà | Les dues pàgines amb loading/error i Mode repàs a Coreà | Provat online i offline | ☑ |
| 6 | Inici | Desplegable de cinturó + requisits + progrés + navegació a Tècniques filtrat | Flux principal complet | ☑ |
| 7 | Natives | Network → provar al mòbil → Haptics → provar → Càmera + fotos → provar | Cada plugin provat al dispositiu | ☑ |
| 8 | Errors i permisos | Tot `docs/07-errors-i-proves.md`, AndroidManifest | Totes les proves OK | ☑ |
| 9 | Disseny i ajustos | Disseny a mida (primer el CSS; després, si cal, ajustos de contingut i funcionalitat) i proves de l'usuari | L'usuari valida cada pantalla | ☐ |
| 10 | Neteja i entrega | CSS sense sobrants, comentaris, `lint:fix`, README amb captures, APK a `apk/`, checklist, mail | `checklist-entrega.md` al 100% | ☐ |

En paral·lel durant tot el projecte (usuari): completar `../dojang-api/db.json` (hangul, fonètica, traducció, vídeos, gups) → `node generar.mjs` → push.

## Calendari orientatiu (entrega 10/12 23:59)
| Dies | Fases |
|---|---|
| 28-29/11 | 0 i 1 |
| 30/11-1/12 | 2 i 3 |
| 2-3/12 | 4 i 5 |
| 4-5/12 | 6 i 7 |
| 6-7/12 | 8 (fet el 29/11) |
| 30/11-6/12 | 9 (disseny i ajustos) |
| 7-9/12 | 10 (marge d'un dia per imprevistos) |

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
| 28/11 | Si no hi ha vídeo, el botó no surt | Ara cap tècnica ni poomsae en té |
| 28/11 | Sense connexió no es desen les dades de l'API; el que ja s'ha carregat es continua veient | Desar tota l'API queda fora de l'abast |
| 28/11 | Fora la infraestructura de tests de la plantilla (Vitest, Playwright i les seves dependències) | A classe no es fan tests i `e2e/` provava la plantilla esborrada |
| 28/11 | Icones de les tabs: `homeOutline`, `bodyOutline`, `footstepsOutline`, `languageOutline` | Aprovades per l'usuari |
| 28/11 | Les pàgines porten `: React.JSX.Element` | L'ESLint de la plantilla ho exigeix |
| 28/11 | Es manté l'`id` de categoria `bal-kisul` | No afecta el funcionament |
| 28/11 | ~~Filtre de grau acumulatiu ("2n Dan" = grau ≤ 2)~~, amb l'etiqueta "Examen" (substituït el 29/11: va per la llista del cinturó) | És el que entra a cada examen |
| 28/11 | Icones de categoria provisionals a `data/dojang.ts`, juntament amb `GRAUS`, `nomGrau()` i `textCorea()` | Un sol fitxer de constants i ajudes compartides |
| 28/11 | Filtres de Tècniques amb `useState` a la pàgina fins a la Fase 6 | No avançar-se: es pujaran a `App.tsx` quan Inici els necessiti |
| 28/11 | Desactivada la regla `react-hooks/set-state-in-effect` a `eslint.config.js` | Marca com a error el patró de càrrega de classe (`useCallback` + `useEffect`) |
| 28/11 | Confirmació de "La domino" amb `IonToast` | Ho demana `05-ux.md`; és un component d'Ionic, sense dependències noves |
| 28/11 | En Mode repàs, tocar una fila només destapa (no obre el detall) | Més fàcil d'entendre |
| 28/11 | "Encara no hi ha la traducció" en destapar una fila sense dades | Que el toc sempre respongui |
| 28/11 | L'agent omple les dades de l'API amb el criteri del Kukkiwon; l'usuari ho revisa tot a la fase de disseny | L'usuari prefereix avançar i revisar el contingut al final |
| 28/11 | Persistència amb helpers comuns (`llegirIds`, `desarIds`, `toggleId`) i una clau per llista | Sense codi repetit entre tècniques i poomsaes |
| 28/11 | `components/BotoDomino.tsx` compartit pel detall i per Poomsaes | Sense codi repetit |
| 28/11 | "Compta fins a 10" amb `IonGrid` de 3 columnes | Es llegeix com una taula sense CSS propi |
| 28/11 | El Mode repàs de Coreà afecta els números i el diccionari | Es pot repassar tot el que entra a l'examen |
| 29/11 | ~~Camp `grau` a cada cinturó de l'API (opció a)~~ (tret el mateix dia amb els gups) | Inici aplica el filtre "Examen" sense deduir-lo de l'id; servirà per als gups |
| 29/11 | Només Categoria i Examen pugen a `App.tsx`; no es desen | Són els que aplica Inici; la resta és de la pàgina |
| 29/11 | Inici també carrega `poomsaes.json` | El cinturó només porta els ids de les poomsaes i calen els noms |
| 29/11 | Progrés com a "3 de 18 dominades" | "3/18" no s'entenia |
| 29/11 | Sense botó enrere a les pàgines de tab | Patró habitual d'Android/Ionic; el botó enrere d'Android ja torna a Inici |
| 29/11 | Gups a l'API (Groc → Vermell), amb les 9 tècniques del club (85–93) (A-b) | L'usuari vol el programa complet; pendent de revisar amb el professor |
| 29/11 | El filtre Examen va per la llista `tecniques` del cinturó; fora el `grau` del cinturó (substitueix la decisió del filtre acumulatiu i la del camp `grau`) | Les tècniques del club no entren als Dans; progrés i filtre sempre quadren |
| 29/11 | `grau` de la tècnica = primer cinturó on surt (1 Groc … 7 2n Dan) | Només per al text del detall |
| 29/11 | Poomsaes dels gups: totes fins a la seva, sense obligatòria (B) | Com als Dans |
| 29/11 | Avís sense connexió com a franja sota el títol de cada pàgina (`AvisConnexio`) (A-a) | Es veu bé i no tapa res; un sol component |
| 29/11 | Vídeos de les 9 poomsaes (canal oficial del Kukkiwon), enllaços sense `&list=` (B-a) | Per provar el botó; obren només aquell vídeo |
| 29/11 | El vídeo s'obre a YouTube; es torna amb el botó enrere d'Android. Sense `@capacitor/browser` | Dependència nova i amb YouTube sovint s'obriria l'app igualment |
| 29/11 | Vibració només en marcar "La domino", dins `BotoDomino` | Un sol lloc per al detall i Poomsaes |
| 29/11 | Càmera **sense** permís `CAMERA` (a): obre l'app de càmera del sistema | Mínim de permisos; les proves 8 i 10 no hi apliquen (dir-ho a les observacions) |
| 29/11 | Fotos: qualitat 50, 800×800, en base64 a `localStorage`, desades al moment dins `canviarFoto()` | Que hi càpiguen unes 30 i que el detall sàpiga si no hi ha espai |
| 29/11 | Fora `@capacitor/status-bar`; es mantenen `@capacitor/app` i `@capacitor/keyboard` | No es feia servir / els fa servir Ionic (botó enrere i barra de tabs amb el teclat) |
| 29/11 | Un sol "Torna-ho a provar" a Inici repeteix les dues càrregues (`reintentar()`) | Abans calia prémer-lo dos cops |
| 30/11 | Nova Fase 9 "Disseny i ajustos" abans de l'entrega (que passa a ser la Fase 10) | L'usuari vol un disseny a mida i provar l'app pel seu compte abans d'entregar |
| 30/11 | Una sola imatge, `assets/icon-foreground.png` (silueta blanca sobre el cercle coreà), per a la icona i per a la pantalla de càrrega (`drawable-nodpi/splash_logo.png` amb `windowSplashScreenAnimatedIcon`, cercle de 192 dp; i les `splash.png` d'Android 7–11). Fons `#FFFFFF` a tot arreu (`windowSplashScreenBackground`). Fora el logo del cinturó | Massa logos diferents; el del cinturó tenia massa detall. Les mides es fan a mà (PowerShell): **no executar `npx @capacitor/assets`** |
| 30/11 | Tipografia Montserrat (la del logotip) dins l'app: `src/assets/fonts/montserrat-latin.woff2` (variable 400–700, 38 KB, OFL) + `@font-face` i `--ion-font-family` a `variables.css`. Sense npm. Cap font coreana | Coherència amb el logotip i funciona sense connexió. Android ja escriu el coreà amb Noto Sans KR, la que s'hauria triat |
| 30/11 | Cinturó d'Inici simplificat: banda del color amb costures i barres daurades als Dans (sense nus, puntes ni hangul brodat). Trigrames de les poomsaes: prescindibles si anem justos | Menys CSS i menys risc amb la correcció estricta; el disseny pesa poc a la rúbrica |
| 30/11 | **Criteri de disseny**: correcte i personalitzat, però sense passar-se; senzill i net. Cada element nou ha d'aportar més que el risc que afegeix | Ho demana l'usuari; la correcció és estricta amb "fer només el que es demana" i el disseny pesa poc a la rúbrica |
| 04/12 | Poomsaes: franja del cinturó (`FranjaCinturo`) a dalt de cada targeta i el nom del cinturó al subtítol. El cinturó ve del camp nou `cinturo` de cada poomsae a l'API: Il Jang Groc · Ee i Sam Taronja · Sa i Oh Verd · Yuk Blau · **Chil Vermell** · **Pal 1r Dan** · Koryo 2n Dan. Corregides les llistes acumulades de Blau (1–6) i Vermell (1–7) | Ho indica l'usuari (abans Chil era del Blau i Pal del Vermell). A l'API i no a l'app perquè és una dada del programa, no del disseny |
| 04/12 | Logotip nou a la barra d'Inici: `src/assets/dojang-header.webp` (518×120, 12 KB), fet a partir de `dojang-header.jpg` de l'usuari: el quadriculat de "transparència" venia pintat dins el JPG i s'ha passat a blanc (la barra és blanca), retallat i reduït. Fora `dojang-text.svg` | Ho demana l'usuari. Si es vol transparència real, cal un PNG amb canal alfa |
| 04/12 | "Fer-me una foto" / "Canviar la foto": la forma i la mida de `.boto-app`, però fons negre i text blanc (`.boto-app.boto-foto` a `FotoTecnica.css`) | Ho demana l'usuari: és l'acció principal de la targeta |
| 04/12 | Classe global `.boto-app` (`App.css`) per a tots els botons d'acció, també "Fer-me una foto" i "Esborrar la foto" (aquest en vermell d'avís). Els CSS dels components només porten les diferències, amb `.boto-app.…` perquè guanyin a la global | Ho demana l'usuari: el botó de la foto no encaixava i així l'estil és en un sol lloc |
| 04/12 | Opció A per a "La domino" i "Vídeo" a tota l'app (Poomsaes i detall): fons blanc, vora fina i text negre; dominada, sòlid negre; logo de YouTube vermell. Tot a `BotoDomino.css` i `BotoVideo.css` (substitueix el fons beix; es va provar primer només a Poomsaes) | El beix dins la targeta feia efecte de forat i els colors competien amb les franges |
| 04/12 | Coreà: Mode repàs en bloc blanc (`llista-bloc`) i "Compta fins a 10" en taula blanca amb el hangul gran i la fonètica a sota (fora el degradat blau). Fora la classe `llista-fons`, que ja no feia servir ningú | Ho demana l'usuari (opcions 1 i 2a): coherència amb la resta i protagonisme del coreà |
| 04/12 | Requisits en text (combinació, Kyorugui, trencament) fora dels gups: `requisits` buit a l'API per a Groc → Vermell; els Dans es mantenen. Inici no pinta res si és buit | L'usuari ho ha parlat amb el seu professor: amb el llistat de tècniques n'hi ha prou |
| 04/12 | Inici: indicador de requisits en mig cercle (`IndicadorRequisits`), d'un sol color (el del cinturó), amb dominats/total de tècniques + poomsaes del cinturó, dins la targeta de requisits. SVG propi, sense dependències | Ho demana l'usuari (a partir d'una imatge de referència de dos colors, simplificada a un) |
| 04/12 | "La domino" i "Vídeo" discrets: fons beix (`--dojang-fons`), sense ombra; text blau (`secondary`) a "La domino", gris a "Ja no la domino" i vermell (`tertiary`) a "Vídeo". Fora els `color`/`fill` dels components: tot l'estil a `BotoDomino.css` i `BotoVideo.css` (substitueix el vermell sòlid de sota) | Ho demana l'usuari: els botons treien l'atenció del contingut |
| 04/12 | Botó "Vídeo" (abans "Veure el vídeo", text canviat per l'usuari) vermell de l'app (`tertiary`), text i logo blancs i sense contorn: `color="tertiary"` al component (fora el `fill="outline"`) i el radi a `BotoVideo.css` | Ho demana l'usuari; el text curt hi cap a mitja fila de Poomsaes |
| 04/12 | "La domino" i "Vídeo" arrodonits als extrems (CSS propis `BotoDomino.css` i `BotoVideo.css`, `--border-radius: 999px`, a tota l'app; sense `shape="round"`, que perdia contra el radi general d'`App.css`) i, a Poomsaes, en una sola fila (48 % cadascun). El blau de "La domino" es manté de moment (opcions A–D proposades: negre, contorn→sòlid, botó petit, color nou) | Ho demana l'usuari: els botons pesaven massa |
| 04/12 | Llistes d'Inici i Tècniques com a blocs blancs arrodonits (`llista-bloc` a `App.css`); l'interruptor de Coreà, transparent (`llista-fons`). Es va provar de fer-les transparents i l'usuari ho va descartar | Coherència amb les targetes i el cercador |
| 04/12 | Fons de les pàgines beix (`--dojang-fons` `#f4efe6` a `ion-content`); capçalera, tabs, targetes, llistes i desplegables, blancs. A partir d'ara, l'usuari demana els canvis de disseny d'un en un (sense el pla de blocs 3 i 4) | Ho demana l'usuari: contrast amb els blocs blancs |
| 04/12 | Imatges de les tècniques: captures de l'usuari (amb permís) en WebP de 600 px a `dojang-api/api/imatges/`, camp `imatge` (ruta relativa) només al detall; l'app la mostra sota la traducció, i si falla, "No s'ha pogut carregar la imatge." `generar.mjs` ja no esborra `api/imatges/`. Substitueix "cap imatge d'internet" de `01-idea.md` | Ho demana l'usuari; ~5 KB per imatge (303 KB les 56) |
| 05/12 | Icones de categoria definitives: les d'Ionicons de `data/dojang.ts` (substitueix "provisionals" del 28/11). Es va considerar portar SVG solts de Tabler | Ho decideix l'usuari: coherència visual i cap dependència nova |
| 05/12 | Ratlla de la tab activa en degradat: vermell `tertiary` sòlid fins al 35 %, barreja fins al 65 % i blau `secondary` sòlid fins a la dreta (abans, vermell sòlid). `background` amb `linear-gradient` de 3px a dalt, a `App.css` (un `box-shadow` no admet degradats) | Ho demana l'usuari |
| 05/12 | `success` passa de blau a maragda fosc `#12875a`: ✓ de dominada (Inici, Tècniques, Poomsaes) i barra i comptador d'una categoria completa a Inici. Només canvia `variables.css` | Ho tria l'usuari entre `#1f7a3a` (verd bosc) i `#12875a`. Es va descartar `#17af70` perquè sobre blanc només fa 2,8:1 de contrast; `#12875a` arriba a 4,5:1 |
| 05/12 | Franja negra de sota la capçalera: de 6px a 4px (`--dojang-gruix-cinturo`). Es manté negra i sense degradat | Ho demana l'usuari: pesava una mica massa. El negre fa de contrapunt al degradat de la tab activa |
| 05/12 | Dans: el text `requisits` de l'API surt sota el cercle amb el subtítol "Condicions de l'examen" (estil de "En progrés") i com a llista de punts (`<ul>`), amb 20px d'aire a sobre i sense separador. Abans eren paràgrafs seguits | Ho demana l'usuari. "Condicions" i no "requisits extra" perquè són edat, temps, poomsaes, Kyorugui i dobok, que no compten al cercle |
| 05/12 | Targeta de requisits d'Inici en dues columnes: a l'esquerra "Camí al cinturó X" / "Camí al 1r Dan", estat ("En progrés" gris o "Completat ✓" verd) i "Et falten N requisits"; a la dreta, l'indicador passa de mig cercle a **cercle complet** (120px, `<circle>` girat -90° perquè comenci a dalt) amb el número i "Requisits completats" a dins. Substitueix el `top: 56px` i el `padding-bottom` de la fila de sota. El cercle porta `margin-inline-end: 16px` (a `IniciPage.css`, no al component) perquè no quedi enganxat a la vora | Ho demana l'usuari: la targeta quedava buida. Tot amb el que ja hi havia (CSS i dades del cinturó), sense components nous |
| 05/12 | Indicador de requisits d'Inici: "Requisits completats" en lloc de "Requisits", en majúscules amb `text-transform` (el text del codi continua normal) i amb `max-width` perquè faci dues línies i no toqui els extrems de l'arc. El bloc de text va amb `top: 56px` (no `bottom: 0`), perquè el número no pugi a sobre de l'arc, i `padding-bottom: 16px` a l'indicador per a la segona línia | Ho demana l'usuari |
| 30/11 | Logotip "DOJANG" (SVG, `src/assets/dojang-text.svg`) a la barra de títol d'Inici en lloc del text "Inici"; la resta de pàgines, títol en text | Identitat a la portada sense repetir-lo a cada pàgina; SVG perquè sigui nítid a qualsevol mida |

## Pendents
- [x] Correu al professor: l'API pròpia és vàlida (confirmat a la sessió 2).
- [ ] Revisió final de contingut (fase de disseny): coreà, traduccions i noms de `db.json` (l'usuari amb el seu professor). Icones de categoria: fet (05/12, es queden les d'Ionicons). Mentrestant, l'agent omple les dades amb el criteri del Kukkiwon (p. ex. 앞굽이/뒷굽이 sense 서기).
- [ ] Revisar amb el professor del club el programa de gups (afegit a l'API el 29/11 a partir del programa d'un altre gimnàs) i el coreà de les 9 tècniques del club (85–93, esborrany).
- [ ] Completar els vídeos de les tècniques a `../dojang-api/db.json` (les 9 poomsaes ja en tenen, del canal oficial del Kukkiwon, des del 29/11; el coreà i la traducció de les 93 tècniques ja estan omplerts, pendents de la revisió final).
- [x] Afegir els gups a `cinturons` (29/11).
- [ ] Fase 9: ~~icona i pantalla de càrrega~~ · ~~Bloc 1 tema global~~ · ~~Bloc 2 Inici~~ · Bloc 3 Tècniques i detall · Bloc 4 Poomsaes i Coreà (trigrames prescindibles) · retocs que l'usuari vulgui fer a Inici · ajustos de contingut i funcionalitat que decideixi l'usuari.
- [ ] Fase 10: al README, crèdits de Montserrat (OFL) i explicar `assets/icon-foreground.png` (origen de la icona i de la pantalla de càrrega, mides fetes a mà).
- [ ] Fase 10: esborrar els fitxers de la icona antiga de Capacitor que ja no es fan servir (`drawable-v24/ic_launcher_foreground.xml`, `drawable/ic_launcher_background.xml`) i revisar `public/manifest.json` (nom i icones de la plantilla).
- [ ] Fase 10: neteja (CSS i comentaris), README amb captures, APK a `apk/`, última prova completa amb l'APK, checklist i mail.
- [ ] Observacions del mail: la càmera no demana permís (proves 8 i 10) i "Nearby devices" a Android 17 (`04`).
- [x] Revisar la franja sense connexió a la fase de disseny: la icona queda molt enganxada al text (30/11, `AvisConnexio.css`).

## Registre de sessions
<!-- Afegir a dalt de tot la sessió més recent -->
### Sessió 5 — 2026-12-04
- Resum: **imatges de les tècniques** (ajust de la Fase 9 demanat i aprovat per l'usuari en el mateix missatge).
- Fet:
  - Revisats i reanomenats els noms de les 86 captures de l'usuari (`Desktop/dojang-imgs`): 55 amb el `nom` de l'API, 30 amb `-fora-api` i 1 en dubte (`akumson kalchebi.png`), que l'usuari confirma que és Murup Koki (#78). Cobertura: **56 de 93 (60,2 %)**; en falten 37 (22 són de Bal Kisul/Tuio).
  - API: 56 WebP (600 px, qualitat 75, 303 KB en total) a `api/imatges/`, convertits amb `sharp` instal·lat a una carpeta temporal (no és dependència de cap repo) · camp `imatge` a les 93 tècniques de `db.json` (buit si no en té) · `generar.mjs` conserva `api/imatges/` i treu `imatge` del llistat · README. Publicat per l'usuari (`d732e85`); Murup Koki, en un segon commit (`5a0e1dd`).
  - App: `imatge?` a `Tecnica` · `TecnicaDetallPage`: imatge sota la traducció, amb `onError` → missatge · `TecnicaDetallPage.css` nou · "La domino" dins la targeta, al final, sota la imatge (com a Poomsaes; aprovat per l'usuari).
  - Docs: `01-idea.md`, `03-api.md`, `moduls/tecnica-detall.md`, `07` (prova 25).
  - Lint, `tsc` i build OK.
- Pendent:
  - Fer la prova 25 a l'emulador (amb connexió, sense connexió i tècnica sense imatge).
  - Revisar els dubtes d'assignació (#13/#14, #18, #21/#22, #28, #51).
- Problemes / notes:
  - No hi ha cap conversor d'imatges instal·lat (ni Python): s'ha fet amb `sharp` fora dels repos.

### Sessió 4 — 2026-11-30
- Resum: **Fase 9 començada**. Identitat visual: icona, pantalla de càrrega, logotip, Montserrat, tema global (Bloc 1) i Inici (Bloc 2). Tot validat per l'usuari a l'emulador.
- Pla aprovat: nova Fase 9 "Disseny i ajustos" (l'entrega passa a Fase 10). Primer disseny en 4 blocs: 1 tema global · 2 Inici · 3 Tècniques i detall · 4 Poomsaes i Coreà, amb validació després de cada bloc. Direcció: fons blanc i negre com el logo; colors de cinturó per al nivell; blau `#033378` i vermell `#C60E31` de la icona per als detalls. El cinturó i les fonts es van simplificar durant la sessió (veure decisions).
- Fet:
  - **Icona i pantalla de càrrega**: `assets/icon-foreground.png` (silueta blanca sobre el cercle coreà, l'usuari en va triar una de 4 versions). Mides fetes a mà amb PowerShell a `android/app/src/main/res/`: icona adaptativa i antigues, `drawable-nodpi/splash_logo.png` i les `splash.png`. `styles.xml`: `windowSplashScreenBackground` blanc i `windowSplashScreenAnimatedIcon`.
  - **Logotip** "DOJANG" en SVG (`src/assets/dojang-text.svg`) a la barra de títol d'Inici (`IniciPage.css` nou).
  - **Montserrat** dins l'app (`src/assets/fonts/montserrat-latin.woff2`, `@font-face` a `variables.css`).
  - **Bloc 1 · Tema global**: paleta a `variables.css` · `App.css` nou (franja negra sota el títol, tab activa amb ratlla vermella, targetes planes, botons) · fora `color="primary"` de les 5 barres de títol (no era al pla: calia perquè fossin blanques) · `AvisConnexio.css` nou (aire entre la icona i el text).
  - **Bloc 2 · Inici**: `components/FranjaCinturo.tsx` + `.css` (banda del color amb costures; barres daurades als Dans; `aria-hidden`) a dalt de la targeta de requisits · `estilCinturo()` a `data/dojang.ts` · `IonProgressBar` per categoria.
  - Docs: `05-ux.md`, `moduls/inici.md`, `moduls/natives.md`, `08-entorn-i-build.md`, `checklist-entrega.md`.
  - Lint, `tsc`, build i sync OK a cada pas.
- Pendent:
  - Bloc 3 · Tècniques i detall (`TecnicaItem.tsx`, `TecniquesPage.tsx`, `TecnicaDetallPage.tsx` + els seus `.css`): hangul protagonista, separat de la fonètica i molt gran al detall · mostra petita del color del cinturó al costat del grau (reaprofitant `FranjaCinturo`) · filtres agrupats en un bloc ordenat.
  - Bloc 4 · Poomsaes i Coreà (`PoomsaesPage.tsx`, `CoreaPage.tsx` + els seus `.css`): "Obligatòria" en vermell · taula de números i diccionari amb el hangul destacat · trigrames dels Taegeuk (☰…☷) només si no complica.
  - Tot amb el criteri de senzillesa.
  - Possibles retocs a Inici (l'usuari en vol fer alguns més).
  - Fase 10: crèdits de Montserrat i de la icona al README; esborrar la icona antiga de Capacitor i revisar `public/manifest.json`.
- Problemes / notes:
  - `npx @capacitor/assets`: el sistema de permisos no deixa que l'agent l'executi (l'ha executat l'usuari amb `!`). Reformata `AndroidManifest.xml` (s'ha desfet amb `git checkout`) i, amb `logo.png` i `icon-foreground.png` alhora, no es pot saber quina icona queda. Per això les mides es fan a mà i **no s'ha de tornar a executar**.
  - A Android 12+ la pantalla de càrrega no fa servir `splash.png`: mostra una icona dins un cercle sobre el color de `windowSplashScreenBackground` (per defecte grisós).
  - Per veure una icona nova cal desinstal·lar l'app abans de Run ▶ (el launcher guarda la vella).
  - No cal descarregar cap font coreana: Android ja escriu el coreà amb Noto Sans KR.

### Sessió 3 — 2026-11-29
- Resum: **Fases 6, 7 i 8 tancades** i **gups afegits a l'API** (filtre Examen per cinturó), tot validat per l'usuari a l'emulador.
- Pla aprovat: Fase 6, opció a. Tasques: camp `grau` als cinturons de l'API · filtres Categoria i Examen a `App.tsx` · cinturó objectiu a `localStorage` · `IniciPage` (desplegable, requisits, progrés per categoria que porta a Tècniques filtrat, poomsaes del cinturó) · docs.
- Fet (Fase 6):
  - API: `grau` a 1r Dan (1) i 2n Dan (2) a `db.json` + `node generar.mjs` + README. Publicat per l'usuari.
  - `App.tsx`: `cinturo` (clau `dojang-cinturo`, `llegirCinturo()`) · `filtreCategoria` i `filtreGrau` · `aplicarFiltres()`.
  - `TecniquesPage`: Categoria i Examen per props. `TOTES` i `TOTS_ELS_GRAUS` mogudes a `data/dojang.ts`.
  - `IniciPage`: desplegable, requisits, progrés per categoria que porta a Tècniques filtrat i poomsaes del cinturó.
  - Docs: `moduls/inici.md` (nou), `tecniques.md`, `persistencia.md`, `03-api.md`, `05-ux.md`, `07` (prova 14 ☑; la 18 a mitges).
  - Lint, `tsc` i build OK.
  - **Validat per l'usuari**: Inici → Maki → Tècniques filtrat, enrere d'Android → Inici, progrés en marcar "La domino", poomsae obligatòria, el cinturó es manté en tornar a obrir l'app.
- Pendent:
  - ~~Fase 7: la vibració de la prova 18, l'avís de connexió de la prova 7~~ → fet a la Fase 7.
  - ~~Grau dels gups~~ → resolt: el filtre Examen va per la llista del cinturó (veure a sota).
- Pla aprovat: gups a l'API (A-b, B totes, C ok).
- Fet (gups):
  - API (script d'un sol ús, no queda al repo): 5 gups (ids 1–5) amb tècniques acumulades, poomsaes fins a la seva i, a `requisits`, combinació (la del Groc amb els noms), Kyorugui i trencament · 9 tècniques del club 85–93 (esborrany Kukkiwon) · `grau` recalculat (Groc 13 · Taronja 9 · Verd 16 · Blau 28 · Vermell 10 · 1r Dan 1 · 2n Dan 16) · fora el `grau` dels Dans · README. **Pendent que l'usuari ho publiqui.**
  - `TecniquesPage`: Examen amb els cinturons de l'API i `fetchCinturo(examen)` (loading/error propis, `examenLlest`). `TOTS_ELS_GRAUS` → `TOTS_ELS_EXAMENS`.
  - `App.tsx`: `filtreGrau` → `filtreExamen` · Inici hi passa l'id del cinturó · `GRAUS` amb 7 noms (privada, només per a `nomGrau`) · tipus actualitzats.
  - Docs: `03-api.md`, `01-idea.md`, `05-ux.md`, `moduls/tecniques.md`, `moduls/inici.md`.
  - Lint, `tsc` i build OK. API publicada per l'usuari.
  - **Validat per l'usuari**: 7 cinturons a Inici, Groc → Bal Kisul → Tècniques filtrat (amb Ap Oligui), 1r Dan sense tècniques del club, "Bal Kisul · Taronja" al detall, canvi d'examen amb spinner.
- Pla aprovat: Fase 7 (A-a avís com a franja, B-a vídeos per provar, C ok càmera; després, càmera sense permís: a). Tres blocs amb validació entre cada un: Network → Haptics → Càmera.
- Fet (Fase 7, Bloc 1 · Network):
  - `@capacitor/network` 8.0.1 instal·lat (versió exacta, com els altres plugins) + `cap sync android`. `ACCESS_NETWORK_STATE` ve del manifest del plugin.
  - `App.tsx`: `online` amb `getStatus()` + listener amb neteja → props a les 5 pàgines.
  - Nous: `components/AvisConnexio.tsx` (franja sota el títol) i `components/BotoVideo.tsx` (detall i Poomsaes).
  - Docs: `moduls/natives.md` (nou), `04`, `tecnica-detall.md`, `poomsaes.md`.
  - Vídeos de les 9 poomsaes a l'API (enllaços de l'usuari, comprovats: canal oficial del Kukkiwon; sense `&list=`). Publicat per l'usuari.
  - **Validat per l'usuari a l'emulador**: proves 5, 7 i 19. Decisió: el vídeo s'obre a YouTube i es torna amb el botó enrere d'Android (`05-ux.md`).
- Fet (Fase 7, Bloc 2 · Haptics):
  - `BotoDomino`: `vibrar()` (`ImpactStyle.Light`, `try/catch`) només en marcar. `VIBRATE` ve del manifest del plugin (no cal tocar `AndroidManifest.xml`).
  - Docs: `moduls/natives.md`, `04`, `tecnica-detall.md`, `poomsaes.md`.
  - Lint, `tsc`, build i sync OK. **Validat a l'emulador** (prova 18): una vibració en marcar Moa Sogui i una en marcar una poomsae; cap en desmarcar (registre de `dumpsys vibrator_manager`).
- Fet (Fase 7, Bloc 3 · Càmera):
  - `@capacitor/camera` 8.2.7 (versió exacta). Comprovat a la documentació i al codi del plugin: sense `CAMERA` declarat no demana permís → decisió **a**: cap permís de càmera (proves 8 i 10 → no aplica; s'explicarà a les observacions).
  - `App.tsx`: `fotos` (clau `dojang-fotos`, `llegirFotos()`) i `canviarFoto()` que desa al moment i retorna `false` si no hi ha espai.
  - Nou `components/FotoTecnica.tsx`: `takePhoto` (qualitat 50, 800×800) → base64 · fer/canviar/esborrar · cancel·lar sense error · missatges d'espai i d'error.
  - Docs: `04`, `07`, `checklist-entrega.md`, `moduls/natives.md`, `persistencia.md`, `tecnica-detall.md`.
  - Lint, `tsc`, build i sync OK; manifest només amb `INTERNET`.
  - **Validat per l'usuari a l'emulador**: fer, mantenir en reobrir, canviar i esborrar la foto · cancel·lar sense error (prova 9) · cap finestra de permís · sense espai (prova 21: l'agent va omplir el `localStorage` per la connexió de depuració de la WebView i el va tornar a deixar com estava).
- Pla aprovat: Fase 8 (A-a plugins de la plantilla, B ok esborrar les dades de l'app, C ok proves noves 8b, 23 i 24).
- Fet (Fase 8):
  - Plugins: fora `@capacitor/status-bar`. `@capacitor/keyboard` es va treure i es va tornar a posar (8.0.6): sense ell, la barra de tabs quedava flotant sobre el teclat. Es manté `@capacitor/app` (botó enrere d'Android). Justificat a `04`.
  - Permisos revisats: manifest final amb `INTERNET`, `ACCESS_NETWORK_STATE`, `VIBRATE` i el permís intern d'`androidx`. A Ajustos: "No permissions allowed / denied"; "Nearby devices" (`ACCESS_LOCAL_NETWORK`) el posa Android 17 sol. Tot explicat a `04`.
  - Proves noves a `07`: 8b, 23 i 24. Fetes totes les de `07` (8 i 10 no hi apliquen).
  - Bug arreglat: a Inici, sense connexió, calia prémer "Torna-ho a provar" dos cops → `reintentar()` a `IniciPage` repeteix les dues càrregues.
  - L'agent ha fet part de les proves des de la terminal (`adb`: captures, mode avió, esborrar dades, girar i pantalla petita, permisos de la Càmera del sistema) i ho ha deixat tot com estava.
  - Repàs final amb el build definitiu: proves 5, 7, 9, 11, 14, 18 i 19 OK.
  - Docs: `04`, `07` (proves, registre de bugs i com simular-ho), `checklist-entrega.md`, `moduls/inici.md`, `seguiment.md`.
- Primera prova de l'usuari: (1) Maki sortia buit perquè l'API sense `grau` encara no estava publicada → publicada i resolt; (2) "x/y" no s'entenia → ara "3 de 18 dominades"; (3) sense botó enrere a les pàgines de tab (decisió a `05-ux.md`).
- Problemes / notes:
  - Si l'API publicada no està al dia, l'app mostra dades velles: publicar `dojang-api` abans de provar.
  - `gradlew` des de la terminal no compila: el Java d'Android Studio (v25) és massa nou per al Gradle del projecte. No s'ha tocat la configuració: s'instal·la amb Run ▶ d'Android Studio.
  - Emulador: escriure amb el teclat de l'ordinador plega Gboard en una bombolla (no és de l'app; veure `07`). S'ha posat `show_ime_with_hard_keyboard=1` a l'emulador.
- Pendent en tancar la sessió:
  - Proposar el pla de la Fase 9 i esperar l'aprovació.
  - Revisar amb el professor del club els gups i les 9 tècniques del club; vídeos de les tècniques; revisió final del contingut (fase de disseny).
  - Commits de la sessió: `3535471` (gups), `d9389ea` (Fase 7), `e3625f7` (Fase 8) i el de tancament.

### Sessió 2 — 2026-11-28
- Resum: **Fases 3, 4 i 5 tancades** i validades per l'usuari al navegador i a l'emulador.
- Pla aprovat: Fase 3. Tasques: `EstatCarrega`, `TecnicaItem`, icones de categoria, `TecniquesPage` amb cerca i filtres, `TecnicaDetallPage`, docs. Decisions: grau acumulatiu, icones provisionals, filtres a la pàgina.
- Pla aprovat: Fase 4. Dominades a `App.tsx` + `localStorage` · "La domino" al detall amb `IonToast` (A-a) · ✓ al llistat · "Només les que no domino" · Mode repàs: tocar una fila només revela (B-a).
- Pla aprovat: Fase 5. Poomsaes dominades a `App.tsx` · `PoomsaesPage` en targetes · `CoreaPage` amb números en `IonGrid` (A-a) i diccionari per grups · Mode repàs als números i al diccionari (B-a).
- Fet (Fase 5):
  - `App.tsx`: helpers comuns `llegirIds`, `desarIds` i `toggleId` per a les dues llistes · `poomsaesDominades` (clau `dojang-poomsaes-dominades`).
  - `components/BotoDomino.tsx` (nou, no era al pla): el botó "La domino" compartit pel detall i per Poomsaes, per no repetir codi.
  - `PoomsaesPage`: 9 targetes (coreà, nom amb ✓, significat, `BotoDomino` + toast).
  - `CoreaPage`: Mode repàs · "Compta fins a 10" en `IonGrid` (Nº | coreà propi | sino-coreà; "?" en repàs) · diccionari en 5 grups (`GRUPS_VOCABULARI` a `data/dojang.ts`).
  - Docs: `moduls/poomsaes.md` i `moduls/corea.md` (nous), `persistencia.md`, `tecnica-detall.md`, `07` (com simular errors a l'emulador amb `adb`).
  - **Validat per l'usuari** al navegador i a l'emulador, també sense connexió (error + reintentar).
- Fet (Fase 4):
  - `App.tsx`: `tecniquesDominades` amb lectura mandrosa de `localStorage` (clau `dojang-tecniques-dominades`, dades malmeses → `[]`), desat amb `useEffect` dins `try/catch`, i `toggleTecnicaDominada(id)` per props.
  - Detall: botó "La domino" / "Ja no la domino" i toast "Marcada com a dominada" / "Treta de les dominades".
  - `TecnicaItem`: ✓ verda si està dominada · Mode repàs (només el nom; un toc mostra o amaga) · "Encara no hi ha la traducció" si es destapa una fila sense dades.
  - `TecniquesPage`: interruptors "Només les que no domino" (també el treu "Treure filtres") i "Mode repàs" amb el text d'ajuda.
  - API: omplertes les **73 tècniques que faltaven** (hangul, fonètica i traducció, criteri Kukkiwon) → ara les 84 tenen dades. Publicat per l'usuari.
  - Docs: `moduls/persistencia.md` (nou), `tecniques.md`, `tecnica-detall.md`, `05-ux.md`.
  - **Validat per l'usuari**: proves 11, 16 i 17 (navegador i emulador).
- Fet (Fase 3):
  - `src/data/dojang.ts`: icones de categoria, `GRAUS`, `nomGrau()` i `textCorea()`. Al pla era `data/categories.ts`, però conté més coses.
  - `components/EstatCarrega.tsx` (loading/error/reintent) i `components/TecnicaItem.tsx`.
  - `TecniquesPage`: tècniques i categories en paral·lel · cerca (nom, hangul, fonètica, traducció) · filtres Categoria i Examen · comptador · "Treure filtres" · estat buit · fora el botó provisional.
  - `TecnicaDetallPage`: targeta amb categoria · examen, nom, coreà i traducció · id invàlid o 404 → "…: no existeix." + "Torna a Tècniques".
  - Servei: missatge propi per al 404.
  - `eslint.config.js`: desactivada `react-hooks/set-state-in-effect` (opció a de l'usuari).
  - API: categoria `bal-kisul` reanomenada a **Bal Kisul** (발기술, balgisul, "Tècniques de peu"); l'usuari ho ha publicat.
  - Docs: `moduls/tecniques.md` i `moduls/tecnica-detall.md` (nous), `servei-api.md`, `navegacio.md`, `02-arquitectura.md`, proves 3, 4, 6, 15, 20 i 22 marcades a `07`.
  - **Validat per l'usuari** al navegador i a l'emulador (flux, cerca, filtres, buit, 404, sense connexió amb el mode avió i reintent).
- Pendent:
  - ~~Correu al professor~~ → fet: l'API pròpia és vàlida.
  - Fase 6 (Inici): pujar els filtres de Tècniques a `App.tsx` perquè Inici els pugui aplicar.
  - Revisió final del coreà i les traduccions de les 84 tècniques (fase de disseny), sobretot les de Pum i les traduccions llargues (Bande/Baro).
  - Icones de categoria: es mantenen fins a la fase de disseny; l'usuari dirà si cal canviar-les.
  - Prova 7 de `07`: falta l'avís de connexió (Fase 7).
- Problemes / notes:
  - `eslint-plugin-react-hooks` v7 marca el patró de càrrega de classe com a error, fins i tot amb el `setState` després de l'`await`. Resolt desactivant la regla (sense canviar el patró).
  - El nom "Chagui" de la categoria venia de `db.json`, no del codi: els textos de l'API es corregeixen a `../dojang-api/` i s'han de publicar.
  - Prova offline al navegador: refrescar amb DevTools Offline mostra el dinosaure de Chrome, perquè `ionic serve` tampoc no respon. Cal provar-ho sense refrescar i amb "Disable cache": GitHub Pages deixa guardar els JSON uns 10 minuts i, si no, es continuen veient les dades.
  - L'emulador té Android en anglès i l'usuari no trobava el menú d'aplicacions: s'ha fet amb `adb` des de la terminal (veure `07`).
  - Prova 17: semblava que el Mode repàs no anava amb una categoria concreta, però era que aquelles tècniques encara no tenien dades. Resolt amb el text "Encara no hi ha la traducció" i omplint l'API.

### Sessió 1 — 2026-11-28
- Pla aprovat: Bloc A (tancar la Fase 0) · Bloc B (Fase 1: revisar i publicar l'API) · Fase 2 (estructura base, 7 tasques).
- Fet:
  - **Fase 0**: revisats `00`, `01` i `02` · `appId` `cat.dojang.app` i `appName` `Dojang` (a `capacitor.config.ts`, `build.gradle` i `strings.xml`, i `MainActivity.java` moguda a `cat/dojang/app/`) · versió de Capacitor i nom de la carpeta de l'API corregits als docs · Network afegit a `02` · miniatures tretes de `01` · validat a l'emulador (al calaix surt "Dojang").
  - **Fase 1**: revisat `db.json` (84 tècniques, 9 poomsaes, 1r i 2n Dan, 10 números, 36 paraules, sense referències trencades) · omplertes les 11 tècniques de Sogui (esborrany) · treta la fila de cinturó `PENDENT` · `dojang-api` publicada a `https://marccodinallonch.github.io/dojang-api/api/` (respon 200 amb CORS obert) · URL real a `03-api.md` i al README de l'API · decisions sobre el vídeo buit i el funcionament sense connexió a `01`, `04` i `05`.
  - **Fase 2**: fora la plantilla i els tests (fitxers, scripts, bloc `test` de `vite.config.ts`, entrades de Playwright i 6 dependències de desenvolupament) · `App.tsx` amb 4 tabs i `/tecniques/:id` · 5 pàgines provisionals · `types/dojang.ts` · `services/dojangService.ts` · `index.html` amb el títol Dojang i `lang="ca"` · docs `moduls/navegacio.md` i `moduls/servei-api.md` · lint net i build OK · **validat per l'usuari al navegador i a l'emulador**.
  - L'usuari ha fet els commits als dos repositoris. Redactat el text del correu al professor.
- Pendent:
  - Enviar el correu al professor sobre l'API.
  - Revisar l'esborrany de les 11 tècniques de Sogui, sobretot Ap Kubi i Tuit Kubi (앞굽이/뒷굽이: sense 서기, com les escriu el Kukkiwon).
  - Fase 3: treure el botó provisional "Veure la tècnica 1" de `TecniquesPage`.
- Problemes / notes:
  - No hi ha `gh` instal·lat: els repositoris de GitHub els crea l'usuari des del web.
  - L'ESLint de la plantilla exigeix el tipus de retorn a les funcions exportades; el codi de classe no el posa (anotat a `02-arquitectura.md`).
  - Risc per a la Fase 7: `webPath` de la càmera és temporal i el `localStorage` té un límit d'uns 5 MB. Caldrà fer fotos de qualitat baixa i mostrar un error si no hi ha espai.

### Sessió N — AAAA-MM-DD
- Pla aprovat: …
- Fet: …
- Pendent: …
- Problemes / notes: …
