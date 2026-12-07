# 02 · Arquitectura i estil (extrets del codi de classe)

> Fonts: **RenfeLiveMap** (API + càmera; és l'estil de referència del professor) i **TaskFlow** (formularis, estat compartit i persistència).
> No es copia cap funcionalitat d'aquestes pràctiques: només **com** es programa.
> Un cop validat per l'usuari, és obligatori: cap fitxer, carpeta, llibreria o patró nou sense aprovació.

## Versions (fer servir les mateixes)
| Paquet | Versió |
|---|---|
| `@ionic/react`, `@ionic/react-router` | ^9.0.0 |
| `react`, `react-dom` | 19.0.0 |
| `react-router`, `react-router-dom` | ^6.30.0 (API v6: `element=`, `Navigate`, `useNavigate`, `useParams`) |
| `@capacitor/core`, `@capacitor/cli` | 8.6.3 (la que va instal·lar la plantilla) |
| Plugins de la plantilla | `@capacitor/app`, `haptics`, `keyboard`, `status-bar` |
| Plugins vistos a classe | `@capacitor/camera` (v8, API `Camera.takePhoto`) |
| Plugins aprovats (no vistos a classe) | `@capacitor/network` (v8): aprovat el 28/11, s'instal·la a la Fase 7 |
| `ionicons` | ^8.1.0 |
| Eines | Vite (`react-vite`), TypeScript ~5.9 `strict`, ESLint + Prettier (`@ionic/prettier-config`) |

Plantilla **`blank`**, amb les tabs fetes a mà a `App.tsx`.

## Estructura de carpetes
```
src/
  App.tsx                 ← IonTabs + rutes (+ estat compartit si més d'una pàgina el necessita)
  App.css                 ← estils globals (només si cal)
  main.tsx                ← no es toca
  pages/
    XxxPage.tsx           ← una pàgina per ruta, sufix "Page"
    XxxPage.css           ← estils d'aquella pàgina
  components/             ← components reutilitzables (targeta d'element, estat buit…)
  services/
    xxxService.ts         ← tota la comunicació amb l'API
  types/
    xxx.ts                ← interfícies dels models que fa servir l'app
  data/
    xxx.ts                ← dades inicials/constants (si en calen)
  theme/
    variables.css
```

## Patrons de classe
### Components i pàgines
- `export default function TrainsPage() { … }` (estil RenfeLiveMap). `App` com a `const App: React.FC = () => ( … );`.
  - Nosaltres hi afegim el tipus de retorn, `export default function IniciPage(): React.JSX.Element`, perquè l'ESLint de la plantilla (`explicit-module-boundary-types`) ho exigeix i `npm run lint` ha de quedar net.
- Props tipades amb `interface XxxProps { … }` just a sobre del component (TaskFlow).
- Un sol `import { … } from '@ionic/react';` multilínia, ordenat alfabèticament.
- `import type { … }` per als tipus.
- Helpers purs fora del component (`formatTime`, `parseFeed`); subcomponents petits al mateix fitxer si només s'usen allà (`MapResizeFix`).
- Constants en MAJÚSCULES a dalt del fitxer (`const POLL_MS = 10_000;`).

### Routing i navegació
```tsx
<IonReactRouter>
  <IonTabs>
    <IonRouterOutlet>
      <Route path="/trens" element={<TrainsPage />} />
      <Route path="/" element={<Navigate to="/trens" replace />} />
    </IonRouterOutlet>
    <IonTabBar slot="bottom">
      <IonTabButton tab="trens" href="/trens">
        <IonIcon icon={trainOutline} />
        <IonLabel>Trens</IonLabel>
      </IonTabButton>
    </IonTabBar>
  </IonTabs>
</IonReactRouter>
```
- Rutes en català (`/trens`, `/camera`). Icones `…Outline` d'ionicons.
- Navegació per codi: `useNavigate()`. Ruta de detall: `useParams()` de react-router-dom v6 (no surt a classe però l'enunciat ho demana: "routing, params").

### Hooks utilitzats a classe
`useState`, `useEffect` (amb funció de neteja), `useCallback` (funcions de càrrega), `useMemo` (llistes filtrades), `useRef` (evitar crides duplicades). Cap altre.

### Crides a l'API (`services/`)
- Funció privada `getJson(url)` que fa la petició i **llança error si `!response.ok`** (`throw new Error(\`HTTP ${response.status}\`)`).
- Funció de transformació (`parseFeed`) que converteix el JSON cru al model propi de `types/`, amb `?.` i `??` per a camps que poden faltar, i descarta els elements invàlids.
- Funció exportada `async function fetchXxx(): Promise<Model>` que és la que crida la pàgina.
- A classe s'usa `CapacitorHttp` al mòbil i `fetch` al navegador perquè l'API de Renfe no té CORS. **Si la nostra API té CORS, n'hi ha prou amb `fetch`** (fer només el necessari).
- **Diferència amb classe**: `getJson` talla la petició als 10 s (`AbortController` + `setTimeout`, constant `TEMPS_MAXIM_MS`) i mostra l'error amb "Torna-ho a provar". A classe no es fa, però amb mala cobertura un `fetch` pot quedar-se esperant sense fi i l'enunciat demana que l'usuari no es quedi mai amb un loading etern (decisió del 07/12, `03-api.md`).

### Càrrega a la pàgina
```tsx
const [items, setItems] = useState<Item[]>([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');

const loadItems = useCallback(async () => {
  setLoading(true);
  setError('');
  try {
    setItems(await fetchItems());
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Missatge per defecte');
  } finally {
    setLoading(false);
  }
}, []);

useEffect(() => {
  void loadItems();
}, [loadItems]);
```
- Crides asíncrones des dels events amb `onClick={() => void loadItems()}`.
- La regla `react-hooks/set-state-in-effect` (plugin v7 de la plantilla) està desactivada a `eslint.config.js`, perquè marca aquest patró de classe com a error (decisió del 28/11).
- Nosaltres comencem amb `useState(true)` per a `loading` quan la pàgina carrega en obrir-se; així no es veu l'estat buit abans de la primera càrrega.
- Loading i error comuns a totes les pàgines: component `components/EstatCarrega.tsx`.
- Loading: `IonSpinner name="crescent"` (dins el botó a classe) i botó `disabled={loading}`.
- **Diferència amb classe**: RenfeLiveMap, si falla l'API, mostra dades mock. Nosaltres **no**: mostrem l'error i un botó "Torna-ho a provar" (l'enunciat penalitza les dades hardcoded i vol errors visibles).

### Errors i avisos a la UI
- Error: `{error && <IonText color="danger"><p>{error}</p></IonText>}`.
- Avís: `<IonBadge color="warning">AVÍS</IonBadge> text`.
- Validació de formularis (si n'hi ha): objecte `errors` a `useState`, `validateForm()`, `IonText color="danger"` sota cada camp (TaskFlow).

### Plugins natius
```tsx
async function takePhoto() {
  setError('');
  try {
    const result = await Camera.takePhoto({ quality: 85 });
    setPhotoUrl(result.webPath ?? '');
  } catch (err) {
    setError(err instanceof Error ? err.message : 'No hem pogut obrir la càmera');
  }
}
```
- Crida directa al plugin dins una funció `async` de la pàgina, sempre dins `try/catch`, i error mostrat amb `IonText`.
- Escoltadors (p. ex. canvis de xarxa) dins `useEffect` amb neteja, com el `setInterval` de classe.

### Filtres i llistes
- `IonSearchbar` amb `onIonInput={(event) => setQuery(event.detail.value ?? '')}`.
- Llista filtrada amb `useMemo` (`trim().toLowerCase()` + `includes`).
- `IonList` → `IonItem` → `IonLabel` amb `<h2>` i `<p>`. `key` única.

### Estat compartit i persistència (TaskFlow)
- Si diverses pàgines comparteixen dades, `useState` a `App.tsx` i es passen per props juntament amb les funcions que les modifiquen (`toggleTask`, `addTask`).
- Actualitzacions immutables: `prev.map(...)`, `[...prev, nou]`, `{ ...item, camp }`.
- `localStorage`: lectura mandrosa `useState(() => { … JSON.parse dins try/catch … })` + `useEffect` que desa quan l'estat canvia.

### UI
- `IonHeader` → `IonToolbar color="primary"` → `IonTitle`.
- `IonContent className="ion-padding"`. Blocs dins `IonCard` (`IonCardHeader`/`IonCardTitle`/`IonCardContent`).
- Botons principals `expand="block"`; secundaris `color="medium" fill="outline"`.
- Inputs amb `label` i `labelPlacement="stacked"`.
- Utilitats Ionic (`ion-margin-top`, `ion-padding`) abans que CSS propi.
- `App.tsx` importa només els CSS d'Ionic que es fan servir (RenfeLiveMap en treu els opcionals).

### Format i comentaris
- 2 espais, cometes simples, punt i coma (Prettier `@ionic/prettier-config` → `npm run lint:fix`).
- Comentaris breus que expliquen el **perquè** d'un bloc no evident (com el de `MapResizeFix` o el del proxy CORS). Nosaltres en català.

## Millores obligatòries respecte al codi de classe
Coses que hi ha a classe però que el professor penalitza:
- Eliminar restes de la plantilla: `Home.tsx`, `Home.css`, `ExploreContainer.*`, `App.test.tsx` si no s'usa.
- Cap classe CSS a l'HTML sense estil definit, i cap estil sense ús (a RenfeLiveMap `page-shell`, `section-card` i `preview-photo` no tenen CSS).
- Sense `console.log` / `console.warn`.
- Sense `any`: tipar les respostes de l'API amb interfícies (encara que siguin parcials).
- Sense `style={{…}}` en línia (TaskFlow): estils a la fulla CSS.
- Indentació homogènia (TaskFlow barreja 2 i 4 espais).
- Pàgines no gegants: si una pàgina creix, extreure components a `components/` (TrainsPage ho fa tot en un fitxer).
- Demanar a l'API només el necessari (RenfeLiveMap porta tot el feed i en mostra 20).

## Coses que NO es fan a classe (i per tant no farem)
- Context API, Redux, Zustand o altres gestors d'estat. Hooks personalitzats.
- Axios o altres clients HTTP.
- Llibreries de UI o CSS (Tailwind, MUI…). Única llibreria externa vista: `react-leaflet` (només si l'app necessita mapa).
- `@capacitor/preferences` (la persistència de classe és `localStorage`).
- Escriure tests.
