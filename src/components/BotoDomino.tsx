import { IonButton, IonIcon } from '@ionic/react';
import { checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';

interface BotoDominoProps {
  dominada: boolean;
  onClick: () => void;
}

// Botó "La domino" / "Ja no la domino" del detall de tècnica i de les poomsaes
export default function BotoDomino({ dominada, onClick }: BotoDominoProps): React.JSX.Element {
  return (
    <IonButton
      className="ion-margin-top"
      expand="block"
      color={dominada ? 'medium' : 'success'}
      fill={dominada ? 'outline' : 'solid'}
      onClick={onClick}
    >
      <IonIcon slot="start" icon={dominada ? closeCircleOutline : checkmarkCircleOutline} />
      {dominada ? 'Ja no la domino' : 'La domino'}
    </IonButton>
  );
}
