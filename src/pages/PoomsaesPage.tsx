import { IonContent, IonHeader, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';

export default function PoomsaesPage(): React.JSX.Element {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Poomsaes</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonText color="medium">
          <p>Aquí hi haurà les poomsaes.</p>
        </IonText>
      </IonContent>
    </IonPage>
  );
}
