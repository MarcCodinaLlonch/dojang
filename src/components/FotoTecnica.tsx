import { Camera } from '@capacitor/camera';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
  IonImg,
  IonText,
} from '@ionic/react';
import { cameraOutline, trashOutline } from 'ionicons/icons';
import { useState } from 'react';

import './FotoTecnica.css';

interface FotoTecnicaProps {
  foto?: string;
  onCanviarFoto: (foto: string | null) => boolean; // false si no s'ha pogut desar (sense espai)
}

// El webPath de la càmera és temporal: es llegeix la imatge i es passa a base64 per poder-la desar
async function llegirComDataUrl(webPath: string): Promise<string> {
  const resposta = await fetch(webPath);
  const blob = await resposta.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("No s'ha pogut llegir la foto."));
    reader.readAsDataURL(blob);
  });
}

// Targeta "La meva foto" del detall de tècnica (plugin Càmera)
export default function FotoTecnica({ foto, onCanviarFoto }: FotoTecnicaProps): React.JSX.Element {
  const [error, setError] = useState('');
  const [fentFoto, setFentFoto] = useState(false);

  async function takePhoto() {
    setError('');
    setFentFoto(true);
    try {
      // Foto petita i de qualitat baixa: el localStorage només té uns 5 MB
      const result = await Camera.takePhoto({ quality: 50, targetWidth: 800, targetHeight: 800 });
      if (!result.webPath) throw new Error("No s'ha pogut fer la foto.");
      const dataUrl = await llegirComDataUrl(result.webPath);
      if (!onCanviarFoto(dataUrl)) setError("No queda espai per a més fotos. Esborra'n alguna.");
    } catch (err) {
      const missatge = err instanceof Error ? err.message : '';
      // Si l'usuari tanca la càmera sense fer la foto, no és cap error
      if (/cancel/i.test(missatge)) return;
      if (/permission/i.test(missatge)) {
        setError('Per fer la foto cal permís de càmera. Pots activar-lo a Ajustos.');
      } else {
        setError("No s'ha pogut fer la foto. Torna-ho a provar.");
      }
    } finally {
      setFentFoto(false);
    }
  }

  return (
    <IonCard>
      <IonCardHeader>
        <IonCardTitle>La meva foto</IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        {foto ? (
          <IonImg src={foto} alt="La meva foto fent la tècnica" />
        ) : (
          <IonText color="medium">
            <p>Fes-te una foto fent la tècnica per veure com et surt.</p>
          </IonText>
        )}
        <IonButton
          className="ion-margin-top boto-app boto-foto"
          expand="block"
          disabled={fentFoto}
          onClick={() => void takePhoto()}
        >
          <IonIcon slot="start" icon={cameraOutline} />
          {foto ? 'Canviar la foto' : 'Fer-me una foto'}
        </IonButton>
        {foto && (
          <IonButton
            className="ion-margin-top boto-app boto-foto-esborrar"
            expand="block"
            onClick={() => onCanviarFoto(null)}
          >
            <IonIcon slot="start" icon={trashOutline} />
            Esborrar la foto
          </IonButton>
        )}
        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}
      </IonCardContent>
    </IonCard>
  );
}
