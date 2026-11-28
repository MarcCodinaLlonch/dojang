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

// Llegeix les dominades desades; si les dades estan malmeses, comença de zero
function llegirTecniquesDominades(): number[] {
  try {
    const saved = localStorage.getItem(CLAU_TECNIQUES_DOMINADES);
    const ids: unknown = saved ? JSON.parse(saved) : [];
    return Array.isArray(ids) ? ids.filter((id): id is number => typeof id === 'number') : [];
  } catch {
    return [];
  }
}

const App: React.FC = () => {
  // Estat compartit per Tècniques, el detall i (Fase 6) Inici
  const [tecniquesDominades, setTecniquesDominades] = useState<number[]>(llegirTecniquesDominades);

  useEffect(() => {
    try {
      localStorage.setItem(CLAU_TECNIQUES_DOMINADES, JSON.stringify(tecniquesDominades));
    } catch {
      // Si no es pot desar (sense espai), l'app continua amb l'estat en memòria
    }
  }, [tecniquesDominades]);

  function toggleTecnicaDominada(id: number) {
    setTecniquesDominades((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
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
            <Route path="/poomsaes" element={<PoomsaesPage />} />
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
