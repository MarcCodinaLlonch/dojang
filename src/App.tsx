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

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route path="/inici" element={<IniciPage />} />
          <Route path="/tecniques" element={<TecniquesPage />} />
          <Route path="/tecniques/:id" element={<TecnicaDetallPage />} />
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

export default App;
