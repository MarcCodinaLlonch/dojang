import { IonButton, IonContent, IonHeader, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';

export default function TecniquesPage(): React.JSX.Element {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Tècniques</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonText color="medium">
          <p>Aquí hi haurà el catàleg de tècniques.</p>
        </IonText>
        {/* Provisional (Fase 2): per provar la ruta de detall. A la Fase 3 el substitueix el llistat */}
        <IonButton expand="block" routerLink="/tecniques/1">
          Veure la tècnica 1
        </IonButton>
      </IonContent>
    </IonPage>
  );
}
