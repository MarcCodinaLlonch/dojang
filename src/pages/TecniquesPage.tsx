import {
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonList,
  IonPage,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useCallback, useEffect, useMemo, useState } from 'react';

import EstatCarrega from '../components/EstatCarrega';
import TecnicaItem from '../components/TecnicaItem';
import { GRAUS } from '../data/dojang';
import { fetchCategories, fetchTecniques } from '../services/dojangService';
import type { Categoria, Tecnica } from '../types/dojang';

const TOTES = 'totes';
const TOTS_ELS_GRAUS = 0;

export default function TecniquesPage(): React.JSX.Element {
  const [tecniques, setTecniques] = useState<Tecnica[]>([]);
  const [categories, setCategories] = useState<Categoria[]>([]);
  // true d'entrada: així no es veu l'estat buit abans de la primera càrrega
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [query, setQuery] = useState('');
  const [categoria, setCategoria] = useState(TOTES);
  const [grau, setGrau] = useState(TOTS_ELS_GRAUS);

  const loadTecniques = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // Les dues peticions en paral·lel: els filtres necessiten les categories
      const [dadesTecniques, dadesCategories] = await Promise.all([fetchTecniques(), fetchCategories()]);
      setTecniques(dadesTecniques);
      setCategories(dadesCategories);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No s'han pogut carregar les tècniques.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTecniques();
  }, [loadTecniques]);

  const filtresActius = query.trim() !== '' || categoria !== TOTES || grau !== TOTS_ELS_GRAUS;

  const tecniquesFiltrades = useMemo(() => {
    const text = query.trim().toLowerCase();
    return tecniques.filter(
      (tecnica) =>
        (categoria === TOTES || tecnica.categoria === categoria) &&
        // El grau és acumulatiu: a l'examen de 2n Dan entren també les de 1r
        (grau === TOTS_ELS_GRAUS || tecnica.grau <= grau) &&
        [tecnica.nom, tecnica.hangul, tecnica.fonetica, tecnica.traduccio].some((camp) =>
          camp.toLowerCase().includes(text),
        ),
    );
  }, [tecniques, query, categoria, grau]);

  function treureFiltres() {
    setQuery('');
    setCategoria(TOTES);
    setGrau(TOTS_ELS_GRAUS);
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Tècniques</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <EstatCarrega
          loading={loading}
          error={error}
          textCarregant="Carregant tècniques…"
          onRetry={() => void loadTecniques()}
        />

        {!loading && !error && (
          <>
            <IonSearchbar
              value={query}
              placeholder="Cerca pel nom o la traducció"
              onIonInput={(event) => setQuery(event.detail.value ?? '')}
            />
            <IonList>
              <IonItem>
                <IonSelect
                  label="Categoria"
                  labelPlacement="stacked"
                  value={categoria}
                  onIonChange={(event) => setCategoria(event.detail.value ?? TOTES)}
                >
                  <IonSelectOption value={TOTES}>Totes</IonSelectOption>
                  {categories.map((item) => (
                    <IonSelectOption key={item.id} value={item.id}>
                      {item.nom} · {item.traduccio}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>
              <IonItem>
                <IonSelect
                  label="Examen"
                  labelPlacement="stacked"
                  value={grau}
                  onIonChange={(event) => setGrau(event.detail.value ?? TOTS_ELS_GRAUS)}
                >
                  <IonSelectOption value={TOTS_ELS_GRAUS}>Tots</IonSelectOption>
                  {GRAUS.map((item) => (
                    <IonSelectOption key={item.valor} value={item.valor}>
                      {item.nom}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>
            </IonList>

            <IonText color="medium">
              <p>
                {tecniquesFiltrades.length} de {tecniques.length} tècniques
              </p>
            </IonText>
            {filtresActius && (
              <IonButton expand="block" color="medium" fill="outline" onClick={treureFiltres}>
                Treure filtres
              </IonButton>
            )}

            {tecniquesFiltrades.length === 0 ? (
              <IonText color="medium">
                <p>No hi ha cap tècnica amb aquests filtres.</p>
              </IonText>
            ) : (
              <IonList>
                {tecniquesFiltrades.map((tecnica) => (
                  <TecnicaItem key={tecnica.id} tecnica={tecnica} />
                ))}
              </IonList>
            )}
          </>
        )}
      </IonContent>
    </IonPage>
  );
}
