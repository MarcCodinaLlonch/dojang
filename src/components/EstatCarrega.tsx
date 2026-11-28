import { IonButton, IonSpinner, IonText } from '@ionic/react';

interface EstatCarregaProps {
  loading: boolean;
  error: string;
  textCarregant: string;
  onRetry: () => void;
}

// Loading i error de qualsevol càrrega de l'API: mai una pantalla en blanc
export default function EstatCarrega({
  loading,
  error,
  textCarregant,
  onRetry,
}: EstatCarregaProps): React.JSX.Element | null {
  if (loading) {
    return (
      <div className="ion-display-flex ion-flex-column ion-align-items-center ion-padding">
        <IonSpinner name="crescent" />
        <IonText color="medium">
          <p>{textCarregant}</p>
        </IonText>
      </div>
    );
  }

  if (error) {
    return (
      <>
        <IonText color="danger">
          <p>{error}</p>
        </IonText>
        <IonButton expand="block" onClick={onRetry}>
          Torna-ho a provar
        </IonButton>
      </>
    );
  }

  return null;
}
