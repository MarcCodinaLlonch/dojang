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

import EstatCarrega from '../components/EstatCarrega';
import TecnicaItem from '../components/TecnicaItem';
import { GRAUS, TOTES, TOTS_ELS_GRAUS } from '../data/dojang';
import { fetchCategories, fetchTecniques } from '../services/dojangService';
import type { Categoria, Tecnica } from '../types/dojang';

interface TecniquesPageProps {
  tecniquesDominades: number[];
  // Categoria i grau venen d'App.tsx perquè Inici els pot aplicar
  categoria: string;
  grau: number;
  onCanviarCategoria: (categoria: string) => void;
  onCanviarGrau: (grau: number) => void;
}

export default function TecniquesPage({
  tecniquesDominades,
  categoria,
  grau,
  onCanviarCategoria,
  onCanviarGrau,
}: TecniquesPageProps): React.JSX.Element {
  const [tecniques, setTecniques] = useState<Tecnica[]>([]);
  const [categories, setCategories] = useState<Categoria[]>([]);
  // true d'entrada: així no es veu l'estat buit abans de la primera càrrega
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [query, setQuery] = useState('');
  const [nomesNoDominades, setNomesNoDominades] = useState(false);

  // Mode repàs: no es desa; "revelades" són les files que l'usuari ha tocat per veure'n la traducció
  const [modeRepas, setModeRepas] = useState(false);
  const [revelades, setRevelades] = useState<number[]>([]);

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

  const filtresActius = query.trim() !== '' || categoria !== TOTES || grau !== TOTS_ELS_GRAUS || nomesNoDominades;

  const tecniquesFiltrades = useMemo(() => {
    const text = query.trim().toLowerCase();
    return tecniques.filter(
      (tecnica) =>
        (categoria === TOTES || tecnica.categoria === categoria) &&
        // El grau és acumulatiu: a l'examen de 2n Dan entren també les de 1r
        (grau === TOTS_ELS_GRAUS || tecnica.grau <= grau) &&
        (!nomesNoDominades || !tecniquesDominades.includes(tecnica.id)) &&
        [tecnica.nom, tecnica.hangul, tecnica.fonetica, tecnica.traduccio].some((camp) =>
          camp.toLowerCase().includes(text),
        ),
    );
  }, [tecniques, query, categoria, grau, nomesNoDominades, tecniquesDominades]);

  function treureFiltres() {
    setQuery('');
    onCanviarCategoria(TOTES);
    onCanviarGrau(TOTS_ELS_GRAUS);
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
                  value={grau}
                  onIonChange={(event) => onCanviarGrau(event.detail.value ?? TOTS_ELS_GRAUS)}
                >
                  <IonSelectOption value={TOTS_ELS_GRAUS}>Tots</IonSelectOption>
                  {GRAUS.map((item) => (
                    <IonSelectOption key={item.valor} value={item.valor}>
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

            <IonText color="medium">
              <p>
                {tecniquesFiltrades.length} de {tecniques.length} tècniques
              </p>
              {modeRepas && <p>Toca una targeta per veure&apos;n la traducció.</p>}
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
            )}
          </>
        )}
      </IonContent>
    </IonPage>
  );
}
