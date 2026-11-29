import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { IonButton, IonIcon } from '@ionic/react';
import { checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';

interface BotoDominoProps {
  dominada: boolean;
  onClick: () => void;
}

// Vibració curta en marcar (plugin Haptics). És un extra: si falla, l'acció es fa igualment
async function vibrar() {
  try {
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    // Al navegador o en un mòbil sense vibració no passa res
  }
}

// Botó "La domino" / "Ja no la domino" del detall de tècnica i de les poomsaes
export default function BotoDomino({ dominada, onClick }: BotoDominoProps): React.JSX.Element {
  function marcar() {
    // Només vibra en marcar-la com a dominada, no en treure-la
    if (!dominada) void vibrar();
    onClick();
  }

  return (
    <IonButton
      className="ion-margin-top"
      expand="block"
      color={dominada ? 'medium' : 'success'}
      fill={dominada ? 'outline' : 'solid'}
      onClick={marcar}
    >
      <IonIcon slot="start" icon={dominada ? closeCircleOutline : checkmarkCircleOutline} />
      {dominada ? 'Ja no la domino' : 'La domino'}
    </IonButton>
  );
}
