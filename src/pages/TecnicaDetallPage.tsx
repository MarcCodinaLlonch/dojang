import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonPage,
  IonText,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/react';
import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import AvisConnexio from '../components/AvisConnexio';
import BotoDomino from '../components/BotoDomino';
import BotoVideo from '../components/BotoVideo';
import EstatCarrega from '../components/EstatCarrega';
import FotoTecnica from '../components/FotoTecnica';
import { nomGrau, textCorea } from '../data/dojang';
import { API_URL, TECNICA_NO_EXISTEIX, fetchCategories, fetchTecnica } from '../services/dojangService';
import type { Categoria, Tecnica } from '../types/dojang';
import './TecnicaDetallPage.css';

interface TecnicaDetallPageProps {
  online: boolean;
  tecniquesDominades: number[];
  onToggleDominada: (id: number) => void;
  fotos: Record<number, string>;
  onCanviarFoto: (id: number, foto: string | null) => boolean;
}

export default function TecnicaDetallPage({
  online,
  tecniquesDominades,
  onToggleDominada,
  fotos,
  onCanviarFoto,
}: TecnicaDetallPageProps): React.JSX.Element {
  const { id } = useParams();
  const tecnicaId = Number(id);
  const dominada = tecniquesDominades.includes(tecnicaId);

  const [tecnica, setTecnica] = useState<Tecnica | null>(null);
  const [categories, setCategories] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [missatgeToast, setMissatgeToast] = useState('');
  const [errorImatge, setErrorImatge] = useState(false);

  const loadTecnica = useCallback(async () => {
    setLoading(true);
    setError('');
    setErrorImatge(false);
    try {
      // Un id que no és un número enter (p. ex. /tecniques/abc) no cal demanar-lo a l'API
      if (!Number.isInteger(tecnicaId) || tecnicaId <= 0) {
        throw new Error(TECNICA_NO_EXISTEIX);
      }
      const [dadesTecnica, dadesCategories] = await Promise.all([fetchTecnica(tecnicaId), fetchCategories()]);
      setTecnica(dadesTecnica);
      setCategories(dadesCategories);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No s'ha pogut carregar la tècnica.");
    } finally {
      setLoading(false);
    }
  }, [tecnicaId]);

  useEffect(() => {
    void loadTecnica();
  }, [loadTecnica]);

  const nomCategoria = categories.find((item) => item.id === tecnica?.categoria)?.nom ?? tecnica?.categoria;
  const corea = tecnica ? textCorea(tecnica.hangul, tecnica.fonetica) : '';
  // Una tècnica que no existeix no es pot tornar a provar: només es pot tornar al catàleg
  const noExisteix = error === TECNICA_NO_EXISTEIX;

  function toggleDominada() {
    onToggleDominada(tecnicaId);
    setMissatgeToast(dominada ? 'Treta de les dominades' : 'Marcada com a dominada');
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/tecniques" text="Enrere" />
          </IonButtons>
          <IonTitle>{tecnica?.nom ?? 'Tècnica'}</IonTitle>
        </IonToolbar>
        <AvisConnexio online={online} />
      </IonHeader>
      <IonContent className="ion-padding">
        {noExisteix ? (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        ) : (
          <EstatCarrega
            loading={loading}
            error={error}
            textCarregant="Carregant la tècnica…"
            onRetry={() => void loadTecnica()}
          />
        )}

        {/* Si falla, sempre hi ha una sortida cap al catàleg */}
        {error && (
          <IonButton className="ion-margin-top" expand="block" color="medium" fill="outline" routerLink="/tecniques">
            Torna a Tècniques
          </IonButton>
        )}

        {!loading && !error && tecnica && (
          <>
            <IonCard>
              <IonCardHeader>
                <IonCardSubtitle>
                  {nomCategoria} · {nomGrau(tecnica.grau)}
                </IonCardSubtitle>
                <IonCardTitle>{tecnica.nom}</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                {corea && <p>{corea}</p>}
                {tecnica.traduccio && <p>{tecnica.traduccio}</p>}

                {/* Només les tècniques que en tenen; si no es pot carregar (p. ex. sense connexió), un avís */}
                {tecnica.imatge &&
                  (errorImatge ? (
                    <p className="imatge-tecnica-error">No s'ha pogut carregar la imatge.</p>
                  ) : (
                    <img
                      className="imatge-tecnica"
                      src={API_URL + tecnica.imatge}
                      alt={`${tecnica.nom}: posició final`}
                      onError={() => setErrorImatge(true)}
                    />
                  ))}

                {/* Dins la targeta, com a Poomsaes: tanca la fitxa de la tècnica */}
                <BotoDomino dominada={dominada} onClick={toggleDominada} />
              </IonCardContent>
            </IonCard>
            <BotoVideo video={tecnica.video} online={online} />
            <FotoTecnica foto={fotos[tecnicaId]} onCanviarFoto={(foto) => onCanviarFoto(tecnicaId, foto)} />
          </>
        )}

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
