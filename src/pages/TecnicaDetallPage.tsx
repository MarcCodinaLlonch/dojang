import { IonBackButton, IonButtons, IonContent, IonHeader, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import { useParams } from 'react-router-dom';

export default function TecnicaDetallPage(): React.JSX.Element {
  const { id } = useParams();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/tecniques" text="Enrere" />
          </IonButtons>
          <IonTitle>Tècnica</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonText color="medium">
          <p>Aquí hi haurà el detall de la tècnica {id}.</p>
        </IonText>
      </IonContent>
    </IonPage>
  );
}
