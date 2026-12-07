import {
  IonCard,
  IonCardContent,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonItem,
  IonItemDivider,
  IonItemGroup,
  IonLabel,
  IonList,
  IonPage,
  IonRow,
  IonText,
  IonTitle,
  IonToggle,
  IonToolbar,
} from '@ionic/react';
import { useCallback, useEffect, useMemo, useState } from 'react';

import AvisConnexio from '../components/AvisConnexio';
import EstatCarrega from '../components/EstatCarrega';
import { GRUPS_VOCABULARI, textCorea, toggleId } from '../data/dojang';
import { fetchNombres, fetchVocabulari } from '../services/dojangService';
import type { Nombre, Paraula } from '../types/dojang';
import './CoreaPage.css';

// Cel·la d'un número: el hangul gran i la fonètica petita a sota; en Mode repàs, un "?" fins que es toca
function cellaCorea(visible: boolean, hangul: string, fonetica: string): React.JSX.Element {
  if (!visible) return <span className="corea-nombres-amagat">?</span>;
  return (
    <>
      <span className="corea-nombres-hangul">{hangul}</span>
      <span className="corea-nombres-fonetica">{fonetica}</span>
    </>
  );
}

interface CoreaPageProps {
  online: boolean;
}

export default function CoreaPage({ online }: CoreaPageProps): React.JSX.Element {
  const [nombres, setNombres] = useState<Nombre[]>([]);
  const [vocabulari, setVocabulari] = useState<Paraula[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Mode repàs: claus de les files destapades ("nombre-3", "paraula-7"), per als números i el diccionari
  const [modeRepas, setModeRepas] = useState(false);
  const [revelades, setRevelades] = useState<string[]>([]);

  const loadCorea = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [dadesNombres, dadesVocabulari] = await Promise.all([fetchNombres(), fetchVocabulari()]);
      setNombres(dadesNombres);
      setVocabulari(dadesVocabulari);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No s'ha pogut carregar el coreà.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCorea();
  }, [loadCorea]);

  // Paraules agrupades per tipus; els grups sense paraules no surten
  const grups = useMemo(
    () =>
      GRUPS_VOCABULARI.map((grup) => ({
        ...grup,
        paraules: vocabulari.filter((paraula) => paraula.tipus === grup.tipus),
      })).filter((grup) => grup.paraules.length > 0),
    [vocabulari],
  );

  function canviarModeRepas(actiu: boolean) {
    setModeRepas(actiu);
    setRevelades([]);
  }

  function toggleRevelada(clau: string) {
    if (!modeRepas) return;
    setRevelades((prev) => toggleId(prev, clau));
  }

  function esVisible(clau: string) {
    return !modeRepas || revelades.includes(clau);
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Coreà</IonTitle>
        </IonToolbar>
        <AvisConnexio online={online} />
      </IonHeader>
      <IonContent className="ion-padding">
        <EstatCarrega
          loading={loading}
          error={error}
          textCarregant="Carregant el coreà…"
          onRetry={() => void loadCorea()}
        />

        {!loading && !error && (
          <>
            <IonList className="llista-bloc">
              <IonItem lines="none">
                <IonToggle checked={modeRepas} onIonChange={(event) => canviarModeRepas(event.detail.checked)}>
                  Mode repàs
                </IonToggle>
              </IonItem>
            </IonList>
            {modeRepas && (
              <IonText color="medium">
                <p>Toca una targeta per veure&apos;n la traducció.</p>
              </IonText>
            )}

            <h2 className="titol-llista">Compta fins a 10</h2>
            {nombres.length === 0 ? (
              <IonText color="medium">
                <p>Encara no hi ha cap número.</p>
              </IonText>
            ) : (
              <IonCard className="corea-bloc">
                <IonCardContent className="corea-nombres">
                  <IonGrid>
                    <IonRow className="corea-nombres-capcalera">
                      <IonCol size="2">Nº</IonCol>
                      <IonCol>Coreà propi</IonCol>
                      <IonCol>Sino-coreà</IonCol>
                    </IonRow>
                    {nombres.map((nombre) => {
                      const clau = `nombre-${nombre.id}`;
                      const visible = esVisible(clau);
                      return (
                        <IonRow key={nombre.id} className="corea-nombres-fila" onClick={() => toggleRevelada(clau)}>
                          <IonCol size="2">{nombre.valor}</IonCol>
                          <IonCol>{cellaCorea(visible, nombre.coreaHangul, nombre.coreaFonetica)}</IonCol>
                          <IonCol>{cellaCorea(visible, nombre.sinoHangul, nombre.sinoFonetica)}</IonCol>
                        </IonRow>
                      );
                    })}
                  </IonGrid>
                </IonCardContent>
              </IonCard>
            )}

            <h2 className="titol-llista">Diccionari</h2>
            {grups.length === 0 ? (
              <IonText color="medium">
                <p>Encara no hi ha cap paraula.</p>
              </IonText>
            ) : (
              <IonList className="llista-bloc">
                {grups.map((grup) => (
                  <IonItemGroup key={grup.tipus}>
                    <IonItemDivider className="corea-grup">
                      <IonLabel>{grup.nom}</IonLabel>
                    </IonItemDivider>
                    {grup.paraules.map((paraula) => {
                      const clau = `paraula-${paraula.id}`;
                      const visible = esVisible(clau);
                      const corea = textCorea(paraula.hangul, paraula.fonetica);
                      return (
                        <IonItem key={paraula.id} button={modeRepas} onClick={() => toggleRevelada(clau)}>
                          <IonLabel>
                            <h2>{paraula.nom}</h2>
                            {visible && corea && <p>{corea}</p>}
                            {visible && paraula.significat && <p>{paraula.significat}</p>}
                          </IonLabel>
                        </IonItem>
                      );
                    })}
                  </IonItemGroup>
                ))}
              </IonList>
            )}
          </>
        )}
      </IonContent>
    </IonPage>
  );
}
