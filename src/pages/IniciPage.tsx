import { IonContent, IonHeader, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';

export default function IniciPage(): React.JSX.Element {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Inici</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonText color="medium">
          <p>Aquí hi haurà el teu proper examen i el teu progrés.</p>
        </IonText>
      </IonContent>
    </IonPage>
  );
}
