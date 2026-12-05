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
  IonToggle,
  IonToolbar,
} from '@ionic/react';
import { useCallback, useEffect, useMemo, useState } from 'react';

import AvisConnexio from '../components/AvisConnexio';
import EstatCarrega from '../components/EstatCarrega';
import TecnicaItem from '../components/TecnicaItem';
import { TOTES, TOTS_ELS_EXAMENS } from '../data/dojang';
import { fetchCategories, fetchCinturo, fetchCinturons, fetchTecniques } from '../services/dojangService';
import type { Categoria, Cinturo, CinturoResum, Tecnica } from '../types/dojang';
import './TecniquesPage.css';

interface TecniquesPageProps {
  online: boolean;
  tecniquesDominades: number[];
  // Categoria i examen (id del cinturó) venen d'App.tsx perquè Inici els pot aplicar
  categoria: string;
  examen: number;
  onCanviarCategoria: (categoria: string) => void;
  onCanviarExamen: (examen: number) => void;
}

export default function TecniquesPage({
  online,
  tecniquesDominades,
  categoria,
  examen,
  onCanviarCategoria,
  onCanviarExamen,
}: TecniquesPageProps): React.JSX.Element {
  const [tecniques, setTecniques] = useState<Tecnica[]>([]);
  const [categories, setCategories] = useState<Categoria[]>([]);
  const [cinturons, setCinturons] = useState<CinturoResum[]>([]);
  // true d'entrada: així no es veu l'estat buit abans de la primera càrrega
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Tècniques del cinturó triat a "Examen": es demana només aquest cinturó
  const [cinturoExamen, setCinturoExamen] = useState<Cinturo | null>(null);
  const [loadingExamen, setLoadingExamen] = useState(false);
  const [errorExamen, setErrorExamen] = useState('');

  const [query, setQuery] = useState('');
  const [nomesNoDominades, setNomesNoDominades] = useState(false);

  // Mode repàs: no es desa; "revelades" són les files que l'usuari ha tocat per veure'n la traducció
  const [modeRepas, setModeRepas] = useState(false);
  const [revelades, setRevelades] = useState<number[]>([]);

  const loadTecniques = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // En paral·lel: els filtres necessiten les categories i els cinturons
      const [dadesTecniques, dadesCategories, dadesCinturons] = await Promise.all([
        fetchTecniques(),
        fetchCategories(),
        fetchCinturons(),
      ]);
      setTecniques(dadesTecniques);
      setCategories(dadesCategories);
      setCinturons(dadesCinturons);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No s'han pogut carregar les tècniques.");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadExamen = useCallback(async () => {
    setErrorExamen('');
    if (examen === TOTS_ELS_EXAMENS) return;
    setLoadingExamen(true);
    try {
      setCinturoExamen(await fetchCinturo(examen));
    } catch (err) {
      setErrorExamen(err instanceof Error ? err.message : "No s'han pogut carregar les tècniques de l'examen.");
    } finally {
      setLoadingExamen(false);
    }
  }, [examen]);

  useEffect(() => {
    void loadTecniques();
  }, [loadTecniques]);

  useEffect(() => {
    void loadExamen();
  }, [loadExamen]);

  // La llista es mostra quan les tècniques de l'examen triat ja han arribat (no les d'un altre)
  const examenLlest = examen === TOTS_ELS_EXAMENS || (!loadingExamen && !errorExamen && cinturoExamen?.id === examen);

  const filtresActius = query.trim() !== '' || categoria !== TOTES || examen !== TOTS_ELS_EXAMENS || nomesNoDominades;

  const tecniquesFiltrades = useMemo(() => {
    const text = query.trim().toLowerCase();
    return tecniques.filter(
      (tecnica) =>
        (categoria === TOTES || tecnica.categoria === categoria) &&
        // Cada cinturó porta la llista completa (acumulada) de les tècniques del seu examen
        (examen === TOTS_ELS_EXAMENS || (cinturoExamen?.tecniques.includes(tecnica.id) ?? false)) &&
        (!nomesNoDominades || !tecniquesDominades.includes(tecnica.id)) &&
        [tecnica.nom, tecnica.hangul, tecnica.fonetica, tecnica.traduccio].some((camp) =>
          camp.toLowerCase().includes(text),
        ),
    );
  }, [tecniques, query, categoria, examen, cinturoExamen, nomesNoDominades, tecniquesDominades]);

  function treureFiltres() {
    setQuery('');
    onCanviarCategoria(TOTES);
    onCanviarExamen(TOTS_ELS_EXAMENS);
    setNomesNoDominades(false);
  }

  function canviarModeRepas(actiu: boolean) {
    setModeRepas(actiu);
    setRevelades([]);
  }

  function toggleRevelada(id: number) {
    setRevelades((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tècniques</IonTitle>
        </IonToolbar>
        <AvisConnexio online={online} />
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
              className="tecniques-cercador"
              value={query}
              placeholder="Cerca pel nom o la traducció"
              onIonInput={(event) => setQuery(event.detail.value ?? '')}
            />
            <IonList className="llista-bloc">
              <IonItem>
                <IonSelect
                  label="Categoria"
                  labelPlacement="stacked"
                  value={categoria}
                  onIonChange={(event) => onCanviarCategoria(event.detail.value ?? TOTES)}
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
                  value={examen}
                  onIonChange={(event) => onCanviarExamen(event.detail.value ?? TOTS_ELS_EXAMENS)}
                >
                  <IonSelectOption value={TOTS_ELS_EXAMENS}>Tots</IonSelectOption>
                  {cinturons.map((item) => (
                    <IonSelectOption key={item.id} value={item.id}>
                      {item.nom}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>
              <IonItem>
                <IonToggle
                  checked={nomesNoDominades}
                  onIonChange={(event) => setNomesNoDominades(event.detail.checked)}
                >
                  Només les que no domino
                </IonToggle>
              </IonItem>
              <IonItem lines="none">
                <IonToggle checked={modeRepas} onIonChange={(event) => canviarModeRepas(event.detail.checked)}>
                  Mode repàs
                </IonToggle>
              </IonItem>
            </IonList>

            {examenLlest && (
              <IonText color="medium">
                <p className="tecniques-resum">
                  {tecniquesFiltrades.length} de {tecniques.length} tècniques
                </p>
                {modeRepas && <p>Toca una targeta per veure&apos;n la traducció.</p>}
              </IonText>
            )}
            {filtresActius && (
              <IonButton expand="block" color="medium" fill="outline" onClick={treureFiltres}>
                Treure filtres
              </IonButton>
            )}

            <EstatCarrega
              loading={loadingExamen}
              error={errorExamen}
              textCarregant="Carregant les tècniques de l'examen…"
              onRetry={() => void loadExamen()}
            />

            {examenLlest &&
              (tecniquesFiltrades.length === 0 ? (
                <IonText color="medium">
                  <p>No hi ha cap tècnica amb aquests filtres.</p>
                </IonText>
              ) : (
                <IonList className="llista-bloc">
                  {tecniquesFiltrades.map((tecnica) => (
                    <TecnicaItem
                      key={tecnica.id}
                      tecnica={tecnica}
                      dominada={tecniquesDominades.includes(tecnica.id)}
                      modeRepas={modeRepas}
                      revelada={revelades.includes(tecnica.id)}
                      onToggleRevelada={() => toggleRevelada(tecnica.id)}
                    />
                  ))}
                </IonList>
              ))}
          </>
        )}
      </IonContent>
    </IonPage>
  );
}
