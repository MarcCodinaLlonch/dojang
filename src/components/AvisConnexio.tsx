import { IonIcon, IonLabel, IonToolbar } from '@ionic/react';
import { cloudOfflineOutline } from 'ionicons/icons';

import './AvisConnexio.css';

interface AvisConnexioProps {
  online: boolean;
}

// Franja sota el títol de cada pàgina quan no hi ha connexió; desapareix sola quan torna
export default function AvisConnexio({ online }: AvisConnexioProps): React.JSX.Element | null {
  if (online) return null;

  return (
    <IonToolbar color="warning">
      <IonIcon
        slot="start"
        icon={cloudOfflineOutline}
        className="ion-padding-start avis-connexio-icona"
        aria-hidden="true"
      />
      <IonLabel className="ion-text-wrap ion-padding-end">
        Sense connexió. Pots continuar veient el que ja s&apos;ha carregat.
      </IonLabel>
    </IonToolbar>
  );
}
