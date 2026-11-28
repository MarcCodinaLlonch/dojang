# 00 · Enunciat, rúbrica i notes del professor

> Font de veritat. Si hi ha dubte entre aquest doc i qualsevol altre, mana aquest.
> Enunciat complet: PDF "Projecte Final Ionic React" (PMDM · UVic/Teknós).

## Objectiu
App mòbil pròpia amb **Ionic React**, connectada a una **API externa real**, amb **funcionalitats natives via Capacitor**. Entrega: GitHub + APK instal·lable + README (+ `docs/`).
Idea clau: millor una app petita (≈4 pantalles), API ben integrada i 2-3 natives, que una app gran incompleta.

## Requisits obligatoris
### Ionic React
- Mínim **3 pantalles/vistes** diferenciades.
- Navegació clara: Tabs, routing o combinació.
- Components Ionic, usable en mòbil. Ha de funcionar a Android.

### API externa
- Petició asíncrona (fetch / servei propi).
- **Loading** visible. **Errors** visibles per a l'usuari.
- Dades mostrades de forma útil.
- **Interacció** amb les dades: detall, cerca, filtre, ordenació, favorits… (imprimir JSON o llista sense interacció NO compta).

### Natives (Capacitor)
- Mínim **2** integrades i funcionals, amb sentit dins l'app (no demos aïllades).
- Una **3a** ben resolta ajuda a arribar al nivell alt.

### Lògica React
- `useState` per a l'estat de la UI, `useEffect` per carregar dades / escoltar canvis / inicialitzar.
- Components separats quan hi ha parts reutilitzables. Sense codi repetit. Carpetes comprensibles.
- Routing / params (`/detall/:id`) quan el flux ho necessita.

## Qualitat mínima
| Àrea | Expectativa |
|---|---|
| Interfície | Textos llegibles, controls accessibles, espais coherents, res tallat, pensat per a mòbil |
| Navegació | L'usuari sap on és i com tornar/canviar de secció |
| Errors | Mai pantalla en blanc si falla API o permís |
| Càrrega | Feedback quan una operació tarda |
| Permisos | Gestionar permisos denegats o indisponibilitat |
| Codi | Noms entenedors, sense duplicats, sense blocs gegants |

## Entrega
- **GitHub**: codi complet, sense `node_modules`, s'ha de poder fer `npm install`. Secrets → `.env` + `.env.example`.
- **APK** (debug val): obre sense tancar-se, funcionalitats provables, **mateixa versió que el codi**.
- **README**: nom + descripció, objectiu, API(s) (i si és lliure o no), funcionalitats, plugins Capacitor, com executar, com compilar/obrir Android, **captures**.
- Mail: URL repo · APK · observacions per provar · `docs/*.md`.

## Rúbrica (10 punts)
| Apartat | Punts |
|---|---|
| Funcionament general (estable, flux principal de principi a fi) | 2.0 |
| API i dades (consum, loading/error, interacció real) | 2.0 |
| Ionic, navegació i UI | 1.5 |
| Natives Capacitor (mín. 2, es valora la 3a) | 2.0 |
| Qualitat del codi i arquitectura | 1.0 |
| APK funcional | 0.5 |
| GitHub i README | 0.5 |
| Acabat, UX i proposta pròpia | 0.5 |

Si l'app no s'executa o no es poden provar les funcionalitats principals → no hi ha màxim als apartats tècnics.

**Nivell alt**: 3 natives realment útils + arquitectura clara + persistència o funcionalitat extra + APK estable + UX molt cuidada.

## Què NO és suficient
Una sola pantalla · dades hardcoded · API sense interacció · plugins instal·lats però no usats · només web · només APK · copiar un projecte de classe.

## Notes del professor (classe)
- Es corregirà amb IA i serà **molt estricte amb fer només el que es demana**.
- **NO fer més del que s'ha fet a classe.** L'arquitectura ha de ser **sí o sí la de classe**.
- No agafar la pràctica dels exemples d'idees de l'enunciat.
- **Permisos**: ni més ni menys dels necessaris (demanar-ne de sobres baixa nota).
- El tester "té 3 anys": interfície clara, i tot ha de tenir relació (p. ex. una pestanya de càmera que mostra serps no té sentit).
- Navegació: l'usuari no es pot quedar "tirat" enlloc.
- **Es provarà tot**: treure internet, denegar permisos de càmera/emmagatzematge… Tot amb try/catch i missatge.
- Si l'API tarda → loading.
- Demanar a l'API només el que cal (no portar 1000 resultats per mostrar-ne 10).
- Codi ben tabulat, comentaris estratègics (ni massa llargs ni a tot arreu). Full d'estils entenedor i ordenat. **Estils no utilitzats baixen nota.**
- API sense claus preferiblement (p. ex. DummyJSON o similar).
- Carpeta `docs/` **obligatòria**, amb `CLAUDE.md` curt com a índex, docs per mòdul, UX, agents i `seguiment.md` (fases acordades abans de tocar res; al final de cada sessió es guarda què s'ha fet i què queda pendent).
- APK en un directori a l'arrel del projecte. Entrega per mail.
- Fer un checklist propi abans d'entregar.
