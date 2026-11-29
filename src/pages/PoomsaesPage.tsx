import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/react';
import { checkmarkCircle } from 'ionicons/icons';
import { useCallback, useEffect, useState } from 'react';

import AvisConnexio from '../components/AvisConnexio';
import BotoDomino from '../components/BotoDomino';
import BotoVideo from '../components/BotoVideo';
import EstatCarrega from '../components/EstatCarrega';
import { textCorea } from '../data/dojang';
import { fetchPoomsaes } from '../services/dojangService';
import type { Poomsae } from '../types/dojang';

interface PoomsaesPageProps {
  online: boolean;
  poomsaesDominades: number[];
  onToggleDominada: (id: number) => void;
}

export default function PoomsaesPage({
  online,
  poomsaesDominades,
  onToggleDominada,
}: PoomsaesPageProps): React.JSX.Element {
  const [poomsaes, setPoomsaes] = useState<Poomsae[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [missatgeToast, setMissatgeToast] = useState('');

  const loadPoomsaes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setPoomsaes(await fetchPoomsaes());
    } catch (err) {
      setError(err instanceof Error ? err.message : "No s'han pogut carregar les poomsaes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPoomsaes();
  }, [loadPoomsaes]);

  function toggleDominada(id: number) {
    const dominada = poomsaesDominades.includes(id);
    onToggleDominada(id);
    setMissatgeToast(dominada ? 'Treta de les dominades' : 'Marcada com a dominada');
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Poomsaes</IonTitle>
        </IonToolbar>
        <AvisConnexio online={online} />
      </IonHeader>
      <IonContent className="ion-padding">
        <EstatCarrega
          loading={loading}
          error={error}
          textCarregant="Carregant poomsaes…"
          onRetry={() => void loadPoomsaes()}
        />

        {!loading &&
          !error &&
          poomsaes.map((poomsae) => {
            const dominada = poomsaesDominades.includes(poomsae.id);
            const corea = textCorea(poomsae.hangul, poomsae.fonetica);
            return (
              <IonCard key={poomsae.id}>
                <IonCardHeader>
                  {corea && <IonCardSubtitle>{corea}</IonCardSubtitle>}
                  <IonCardTitle>
                    {poomsae.nom}{' '}
                    {dominada && <IonIcon icon={checkmarkCircle} color="success" aria-label="La domino" />}
                  </IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  {poomsae.significat && <p>{poomsae.significat}</p>}
                  <BotoDomino dominada={dominada} onClick={() => toggleDominada(poomsae.id)} />
                  <BotoVideo video={poomsae.video} online={online} />
                </IonCardContent>
              </IonCard>
            );
          })}

        <IonToast
          isOpen={missatgeToast !== ''}
          message={missatgeToast}
          duration={1500}
          onDidDismiss={() => setMissatgeToast('')}
        />
      </IonContent>
    </IonPage>
  );
}
