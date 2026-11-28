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

setupIonicReact();

const CLAU_TECNIQUES_DOMINADES = 'dojang-tecniques-dominades';
const CLAU_POOMSAES_DOMINADES = 'dojang-poomsaes-dominades';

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

// Afegeix l'id si no hi és i el treu si hi és
function toggleId(ids: number[], id: number): number[] {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

const App: React.FC = () => {
  // Estat compartit per Tècniques, el detall, Poomsaes i (Fase 6) Inici
  const [tecniquesDominades, setTecniquesDominades] = useState(() => llegirIds(CLAU_TECNIQUES_DOMINADES));
  const [poomsaesDominades, setPoomsaesDominades] = useState(() => llegirIds(CLAU_POOMSAES_DOMINADES));

  useEffect(() => {
    desarIds(CLAU_TECNIQUES_DOMINADES, tecniquesDominades);
  }, [tecniquesDominades]);

  useEffect(() => {
    desarIds(CLAU_POOMSAES_DOMINADES, poomsaesDominades);
  }, [poomsaesDominades]);

  function toggleTecnicaDominada(id: number) {
    setTecniquesDominades((prev) => toggleId(prev, id));
  }

  function togglePoomsaeDominada(id: number) {
    setPoomsaesDominades((prev) => toggleId(prev, id));
  }

  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route path="/inici" element={<IniciPage />} />
            <Route path="/tecniques" element={<TecniquesPage tecniquesDominades={tecniquesDominades} />} />
            <Route
              path="/tecniques/:id"
              element={
                <TecnicaDetallPage tecniquesDominades={tecniquesDominades} onToggleDominada={toggleTecnicaDominada} />
              }
            />
            <Route
              path="/poomsaes"
              element={<PoomsaesPage poomsaesDominades={poomsaesDominades} onToggleDominada={togglePoomsaeDominada} />}
            />
            <Route path="/corea" element={<CoreaPage />} />
            <Route path="/" element={<Navigate to="/inici" replace />} />
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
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
