import { IonButton, IonIcon, IonText } from '@ionic/react';
import { logoYoutube } from 'ionicons/icons';

import './BotoVideo.css';

interface BotoVideoProps {
  video?: string;
  online: boolean;
}

// Enllaç al vídeo (s'obre fora de l'app). Sense vídeo no surt; sense connexió, desactivat
export default function BotoVideo({ video, online }: BotoVideoProps): React.JSX.Element | null {
  if (!video) return null;

  return (
    <>
      <IonButton
        className="ion-margin-top boto-app boto-video"
        expand="block"
        href={video}
        target="_blank"
        rel="noopener noreferrer"
        disabled={!online}
      >
        <IonIcon slot="start" icon={logoYoutube} />
        Vídeo
      </IonButton>
      {!online && (
        <IonText color="medium">
          <p>Necessites connexió per veure el vídeo.</p>
        </IonText>
      )}
    </>
  );
}
