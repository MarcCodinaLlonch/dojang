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
  IonText,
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
import FranjaCinturo from '../components/FranjaCinturo';
import { nomCinturo, textCorea } from '../data/dojang';
import { fetchPoomsaes } from '../services/dojangService';
import type { Poomsae } from '../types/dojang';
import './PoomsaesPage.css';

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
        <IonToolbar>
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

        {!loading && !error && poomsaes.length === 0 && (
          <IonText color="medium">
            <p>Encara no hi ha cap poomsae.</p>
          </IonText>
        )}

        {!loading &&
          !error &&
          poomsaes.map((poomsae) => {
            const dominada = poomsaesDominades.includes(poomsae.id);
            const corea = textCorea(poomsae.hangul, poomsae.fonetica);
            // El nom del cinturó també en text: la franja és només decorativa
            const subtitol = [nomCinturo(poomsae.cinturo), corea].filter(Boolean).join(' · ');
            return (
              <IonCard key={poomsae.id} className="poomsae-targeta">
                <FranjaCinturo id={poomsae.cinturo} />
                <IonCardHeader>
                  {subtitol && <IonCardSubtitle>{subtitol}</IonCardSubtitle>}
                  <IonCardTitle className="poomsae-titol">
                    {poomsae.nom}
                    {dominada && (
                      <IonIcon
                        className="poomsae-check"
                        icon={checkmarkCircle}
                        color="success"
                        aria-label="La domino"
                      />
                    )}
                  </IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  {poomsae.significat && <p>{poomsae.significat}</p>}
                  <div className="poomsae-botons">
                    <BotoDomino dominada={dominada} onClick={() => toggleDominada(poomsae.id)} />
                    <BotoVideo video={poomsae.video} online={online} />
                  </div>
                </IonCardContent>
              </IonCard>
            );
          })}

        <IonToast
          isOpen={missatgeToast !== ''}
          message={missatgeToast}
          duration={1500}
          position="bottom"
          positionAnchor="barra-tabs"
          onDidDismiss={() => setMissatgeToast('')}
        />
      </IonContent>
    </IonPage>
  );
}
