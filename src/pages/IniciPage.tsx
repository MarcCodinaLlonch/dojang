import {
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonPage,
  IonProgressBar,
  IonSelect,
  IonSelectOption,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { checkmarkCircle } from 'ionicons/icons';
import { useCallback, useEffect, useMemo, useState } from 'react';

import logotip from '../assets/dojang-header.webp';
import AvisConnexio from '../components/AvisConnexio';
import EstatCarrega from '../components/EstatCarrega';
import FranjaCinturo from '../components/FranjaCinturo';
import IndicadorRequisits from '../components/IndicadorRequisits';
import { iconaCategoria } from '../data/dojang';
import {
  fetchCategories,
  fetchCinturo,
  fetchCinturons,
  fetchPoomsaes,
  fetchTecniques,
} from '../services/dojangService';
import type { Categoria, Cinturo, CinturoResum, Poomsae, Tecnica } from '../types/dojang';

import './IniciPage.css';

interface IniciPageProps {
  cinturo: number | null; // id del cinturó objectiu (desat a App.tsx)
  onCanviarCinturo: (id: number | null) => void;
  tecniquesDominades: number[];
  poomsaesDominades: number[];
  onAplicarFiltres: (categoria: string, examen: number) => void; // examen = id del cinturó
  online: boolean;
}

export default function IniciPage({
  cinturo,
  onCanviarCinturo,
  tecniquesDominades,
  poomsaesDominades,
  onAplicarFiltres,
  online,
}: IniciPageProps): React.JSX.Element {
  const [cinturons, setCinturons] = useState<CinturoResum[]>([]);
  const [categories, setCategories] = useState<Categoria[]>([]);
  const [tecniques, setTecniques] = useState<Tecnica[]>([]);
  const [poomsaes, setPoomsaes] = useState<Poomsae[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Requisits del cinturó triat: es demanen a part i només el d'aquest id
  const [detall, setDetall] = useState<Cinturo | null>(null);
  const [loadingDetall, setLoadingDetall] = useState(false);
  const [errorDetall, setErrorDetall] = useState('');

  const loadDades = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [dadesCinturons, dadesCategories, dadesTecniques, dadesPoomsaes] = await Promise.all([
        fetchCinturons(),
        fetchCategories(),
        fetchTecniques(),
        fetchPoomsaes(),
      ]);
      setCinturons(dadesCinturons);
      setCategories(dadesCategories);
      setTecniques(dadesTecniques);
      setPoomsaes(dadesPoomsaes);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No s'han pogut carregar les dades.");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadDetall = useCallback(async () => {
    if (cinturo === null) {
      setDetall(null);
      return;
    }
    setLoadingDetall(true);
    setErrorDetall('');
    try {
      setDetall(await fetchCinturo(cinturo));
    } catch (err) {
      setErrorDetall(err instanceof Error ? err.message : "No s'han pogut carregar els requisits del cinturó.");
    } finally {
      setLoadingDetall(false);
    }
  }, [cinturo]);

  useEffect(() => {
    void loadDades();
  }, [loadDades]);

  useEffect(() => {
    void loadDetall();
  }, [loadDetall]);

  // Progrés per categoria amb les tècniques que demana el cinturó (les categories buides no surten)
  const progres = useMemo(() => {
    if (!detall) return [];
    return categories
      .map((categoria) => {
        const delCinturo = tecniques.filter(
          (tecnica) => tecnica.categoria === categoria.id && detall.tecniques.includes(tecnica.id),
        );
        const dominades = delCinturo.filter((tecnica) => tecniquesDominades.includes(tecnica.id)).length;
        return { categoria, total: delCinturo.length, dominades };
      })
      .filter((item) => item.total > 0);
  }, [detall, categories, tecniques, tecniquesDominades]);

  const poomsaesCinturo = detall ? poomsaes.filter((poomsae) => detall.poomsaes.includes(poomsae.id)) : [];

  // Requisits del cinturó per a l'indicador: totes les seves tècniques i poomsaes, i quantes en domino
  const totalRequisits = detall ? detall.tecniques.length + detall.poomsaes.length : 0;
  const requisitsDominats = detall
    ? detall.tecniques.filter((id) => tecniquesDominades.includes(id)).length +
      detall.poomsaes.filter((id) => poomsaesDominades.includes(id)).length
    : 0;
  const requisitsFalten = totalRequisits - requisitsDominats;
  const completat = totalRequisits > 0 && requisitsFalten === 0;
  // "Camí al cinturó Groc", però "Camí al 1r Dan"
  const titolCami = detall ? `Camí al ${detall.tipus === 'dan' ? '' : 'cinturó '}${detall.nom}` : '';

  // Sense connexió fallen les dues càrregues: un sol "Torna-ho a provar" les repeteix totes dues
  function reintentar() {
    void loadDades();
    void loadDetall();
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          {/* A la portada, el logotip en lloc del títol "Inici" */}
          <IonTitle>
            <img className="inici-logotip" src={logotip} alt="Dojang" />
          </IonTitle>
        </IonToolbar>
        <AvisConnexio online={online} />
      </IonHeader>
      <IonContent className="ion-padding">
        <EstatCarrega loading={loading} error={error} textCarregant="Carregant…" onRetry={reintentar} />

        {!loading && !error && (
          <>
            <IonList className="llista-bloc">
              <IonItem lines="none">
                <IonSelect
                  label="El meu proper examen"
                  labelPlacement="stacked"
                  placeholder="Tria un cinturó"
                  value={cinturo ?? undefined}
                  onIonChange={(event) => onCanviarCinturo(event.detail.value ?? null)}
                >
                  {cinturons.map((item) => (
                    <IonSelectOption key={item.id} value={item.id}>
                      {item.nom}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>
            </IonList>

            {cinturo === null && (
              <IonText color="medium">
                <p>Tria el teu proper examen per veure què et cal saber.</p>
              </IonText>
            )}

            <EstatCarrega
              loading={loadingDetall}
              error={errorDetall}
              textCarregant="Carregant els requisits…"
              onRetry={() => void loadDetall()}
            />

            {/* detall.id === cinturo: si es canvia de cinturó ràpid, no es mostra la resposta de l'anterior */}
            {cinturo !== null && !loadingDetall && !errorDetall && detall && detall.id === cinturo && (
              <>
                <IonCard className="inici-requisits">
                  <FranjaCinturo id={detall.id} />
                  <IonCardContent>
                    {/* Text a l'esquerra i cercle de progrés a la dreta */}
                    <div className="inici-cami">
                      <div className="inici-cami-text">
                        <h2>{titolCami}</h2>
                        {completat ? (
                          <p className="inici-cami-estat inici-cami-completat">
                            Completat <IonIcon icon={checkmarkCircle} aria-hidden="true" />
                          </p>
                        ) : (
                          <p className="inici-cami-estat">En progrés</p>
                        )}
                        {requisitsFalten > 0 && (
                          <p className="inici-cami-falten">
                            {requisitsFalten === 1 ? 'Et falta 1 requisit' : `Et falten ${requisitsFalten} requisits`}
                          </p>
                        )}
                      </div>
                      <IndicadorRequisits cinturo={detall.id} dominats={requisitsDominats} total={totalRequisits} />
                    </div>
                    {/* A l'API els requisits són un sol text separat per " · "; als gups és buit */}
                    {detall.requisits && (
                      <div className="inici-condicions">
                        <h3>Condicions de l'examen</h3>
                        <ul>
                          {detall.requisits.split(' · ').map((requisit) => (
                            <li key={requisit}>{requisit}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </IonCardContent>
                </IonCard>

                <h2 className="titol-llista">Tècniques</h2>
                {progres.length === 0 ? (
                  <IonText color="medium">
                    <p>Aquest examen no té cap tècnica.</p>
                  </IonText>
                ) : (
                  <IonList className="llista-bloc">
                    {progres.map(({ categoria, total, dominades }) => (
                      <IonItem
                        key={categoria.id}
                        button
                        detail
                        routerLink="/tecniques"
                        onClick={() => onAplicarFiltres(categoria.id, detall.id)}
                      >
                        <IonIcon aria-hidden="true" icon={iconaCategoria(categoria.id)} color="primary" slot="start" />
                        <IonLabel>
                          <h2>{categoria.nom}</h2>
                          <p>{categoria.traduccio}</p>
                          <IonProgressBar
                            className="inici-progres"
                            value={dominades / total}
                            color={dominades === total ? 'success' : 'primary'}
                          />
                        </IonLabel>
                        <IonNote slot="end" color={dominades === total ? 'success' : 'medium'}>
                          {dominades} de {total} dominades
                        </IonNote>
                      </IonItem>
                    ))}
                  </IonList>
                )}

                <h2 className="titol-llista">Poomsaes</h2>
                {poomsaesCinturo.length === 0 ? (
                  <IonText color="medium">
                    <p>Aquest examen no té cap poomsae.</p>
                  </IonText>
                ) : (
                  <IonList className="llista-bloc">
                    {poomsaesCinturo.map((poomsae) => (
                      <IonItem key={poomsae.id}>
                        <IonLabel>
                          <h2>{poomsae.nom}</h2>
                          {poomsae.id === detall.poomsaeObligatoria && (
                            <IonText color="primary">
                              <p>Obligatòria</p>
                            </IonText>
                          )}
                        </IonLabel>
                        {poomsaesDominades.includes(poomsae.id) && (
                          <IonIcon icon={checkmarkCircle} color="success" slot="end" aria-label="La domino" />
                        )}
                      </IonItem>
                    ))}
                  </IonList>
                )}
              </>
            )}
          </>
        )}
      </IonContent>
    </IonPage>
  );
}
