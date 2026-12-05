import { Network } from '@capacitor/network';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { bodyOutline, footstepsOutline, homeOutline, languageOutline } from 'ionicons/icons';
import { useEffect, useState } from 'react';
import { Navigate, Route } from 'react-router-dom';

import { TOTES, TOTS_ELS_EXAMENS } from './data/dojang';
import CoreaPage from './pages/CoreaPage';
import IniciPage from './pages/IniciPage';
import PoomsaesPage from './pages/PoomsaesPage';
import TecnicaDetallPage from './pages/TecnicaDetallPage';
import TecniquesPage from './pages/TecniquesPage';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import './theme/variables.css';
import './App.css';

setupIonicReact();

const CLAU_TECNIQUES_DOMINADES = 'dojang-tecniques-dominades';
const CLAU_POOMSAES_DOMINADES = 'dojang-poomsaes-dominades';
const CLAU_CINTURO = 'dojang-cinturo';
const CLAU_FOTOS = 'dojang-fotos';

// Fotos per id de tècnica (imatges en base64, "data:image/..."). Si estan malmeses, cap
type Fotos = Record<number, string>;

function llegirFotos(): Fotos {
  try {
    const fotos: unknown = JSON.parse(localStorage.getItem(CLAU_FOTOS) ?? '{}');
    if (typeof fotos !== 'object' || fotos === null || Array.isArray(fotos)) return {};
    return Object.fromEntries(
      Object.entries(fotos).filter(
        ([id, foto]) => Number.isInteger(Number(id)) && typeof foto === 'string' && foto.startsWith('data:image'),
      ),
    );
  } catch {
    return {};
  }
}

// Llegeix una llista d'ids desada; si les dades estan malmeses, comença de zero
function llegirIds(clau: string): number[] {
  try {
    const saved = localStorage.getItem(clau);
    const ids: unknown = saved ? JSON.parse(saved) : [];
    return Array.isArray(ids) ? ids.filter((id): id is number => typeof id === 'number') : [];
  } catch {
    return [];
  }
}

function desarIds(clau: string, ids: number[]) {
  try {
    localStorage.setItem(clau, JSON.stringify(ids));
  } catch {
    // Si no es pot desar (sense espai), l'app continua amb l'estat en memòria
  }
}

// Cinturó objectiu desat (un id); si no n'hi ha o està malmès, cap
function llegirCinturo(): number | null {
  try {
    const id: unknown = JSON.parse(localStorage.getItem(CLAU_CINTURO) ?? 'null');
    return typeof id === 'number' ? id : null;
  } catch {
    return null;
  }
}

// Afegeix l'id si no hi és i el treu si hi és
function toggleId(ids: number[], id: number): number[] {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

const App: React.FC = () => {
  // Estat compartit per Inici, Tècniques, el detall i Poomsaes
  const [tecniquesDominades, setTecniquesDominades] = useState(() => llegirIds(CLAU_TECNIQUES_DOMINADES));
  const [poomsaesDominades, setPoomsaesDominades] = useState(() => llegirIds(CLAU_POOMSAES_DOMINADES));
  const [cinturo, setCinturo] = useState(llegirCinturo);
  const [fotos, setFotos] = useState(llegirFotos);

  // Filtres de Tècniques: viuen aquí perquè Inici els pugui aplicar abans d'obrir la pàgina
  const [filtreCategoria, setFiltreCategoria] = useState(TOTES);
  const [filtreExamen, setFiltreExamen] = useState(TOTS_ELS_EXAMENS);

  // Connexió (plugin Network): true d'entrada perquè no surti l'avís abans de saber-ho
  const [online, setOnline] = useState(true);

  useEffect(() => {
    async function llegirConnexio() {
      try {
        const estat = await Network.getStatus();
        setOnline(estat.connected);
      } catch {
        // Si el plugin falla no es mostra l'avís: cada càrrega ja ensenya el seu error
      }
    }
    void llegirConnexio();

    const listener = Network.addListener('networkStatusChange', (estat) => setOnline(estat.connected));
    // Neteja: es treu el listener en desmuntar (addListener retorna una promesa)
    return () => {
      void listener.then((handle) => handle.remove());
    };
  }, []);

  useEffect(() => {
    desarIds(CLAU_TECNIQUES_DOMINADES, tecniquesDominades);
  }, [tecniquesDominades]);

  useEffect(() => {
    desarIds(CLAU_POOMSAES_DOMINADES, poomsaesDominades);
  }, [poomsaesDominades]);

  useEffect(() => {
    try {
      localStorage.setItem(CLAU_CINTURO, JSON.stringify(cinturo));
    } catch {
      // Igual que les dominades: si no es pot desar, es continua amb l'estat en memòria
    }
  }, [cinturo]);

  function toggleTecnicaDominada(id: number) {
    setTecniquesDominades((prev) => toggleId(prev, id));
  }

  function togglePoomsaeDominada(id: number) {
    setPoomsaesDominades((prev) => toggleId(prev, id));
  }

  // Desa (o esborra, amb null) la foto d'una tècnica. Es desa aquí mateix i no amb un useEffect
  // perquè el detall ha de saber si ha fallat per falta d'espai: llavors retorna false i no canvia res
  function canviarFoto(id: number, foto: string | null): boolean {
    const noves = { ...fotos };
    if (foto) noves[id] = foto;
    else delete noves[id];
    try {
      localStorage.setItem(CLAU_FOTOS, JSON.stringify(noves));
    } catch {
      return false;
    }
    setFotos(noves);
    return true;
  }

  function aplicarFiltres(categoria: string, examen: number) {
    setFiltreCategoria(categoria);
    setFiltreExamen(examen);
  }

  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route
              path="/inici"
              element={
                <IniciPage
                  cinturo={cinturo}
                  onCanviarCinturo={setCinturo}
                  tecniquesDominades={tecniquesDominades}
                  poomsaesDominades={poomsaesDominades}
                  onAplicarFiltres={aplicarFiltres}
                  online={online}
                />
              }
            />
            <Route
              path="/tecniques"
              element={
                <TecniquesPage
                  online={online}
                  tecniquesDominades={tecniquesDominades}
                  categoria={filtreCategoria}
                  examen={filtreExamen}
                  onCanviarCategoria={setFiltreCategoria}
                  onCanviarExamen={setFiltreExamen}
                />
              }
            />
            <Route
              path="/tecniques/:id"
              element={
                <TecnicaDetallPage
                  online={online}
                  tecniquesDominades={tecniquesDominades}
                  onToggleDominada={toggleTecnicaDominada}
                  fotos={fotos}
                  onCanviarFoto={canviarFoto}
                />
              }
            />
            <Route
              path="/poomsaes"
              element={
                <PoomsaesPage
                  online={online}
                  poomsaesDominades={poomsaesDominades}
                  onToggleDominada={togglePoomsaeDominada}
                />
              }
            />
            <Route path="/corea" element={<CoreaPage online={online} />} />
            <Route path="/" element={<Navigate to="/inici" replace />} />
          </IonRouterOutlet>
          <IonTabBar slot="bottom" id="barra-tabs">
            <IonTabButton tab="inici" href="/inici">
              <IonIcon icon={homeOutline} />
              <IonLabel>Inici</IonLabel>
            </IonTabButton>
            <IonTabButton tab="tecniques" href="/tecniques">
              <IonIcon icon={bodyOutline} />
              <IonLabel>Tècniques</IonLabel>
            </IonTabButton>
            <IonTabButton tab="poomsaes" href="/poomsaes">
              <IonIcon icon={footstepsOutline} />
              <IonLabel>Poomsaes</IonLabel>
            </IonTabButton>
            <IonTabButton tab="corea" href="/corea">
              <IonIcon icon={languageOutline} />
              <IonLabel>Coreà</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
