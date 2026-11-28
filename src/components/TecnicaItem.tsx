import { IonIcon, IonItem, IonLabel, IonText } from '@ionic/react';
import { checkmarkCircle } from 'ionicons/icons';

import { iconaCategoria, textCorea } from '../data/dojang';
import type { Tecnica } from '../types/dojang';

interface TecnicaItemProps {
  tecnica: Tecnica;
  dominada: boolean;
  modeRepas: boolean;
  revelada: boolean;
  onToggleRevelada: () => void;
}

export default function TecnicaItem({
  tecnica,
  dominada,
  modeRepas,
  revelada,
  onToggleRevelada,
}: TecnicaItemProps): React.JSX.Element {
  const corea = textCorea(tecnica.hangul, tecnica.fonetica);
  // En Mode repàs, el coreà i la traducció només es veuen si l'usuari toca la fila
  const mostrarDetalls = !modeRepas || revelada;

  return (
    <IonItem
      button
      detail={!modeRepas}
      routerLink={modeRepas ? undefined : `/tecniques/${tecnica.id}`}
      onClick={modeRepas ? onToggleRevelada : undefined}
    >
      <IonIcon aria-hidden="true" icon={iconaCategoria(tecnica.categoria)} color="primary" slot="start" />
      <IonLabel>
        <h2>{tecnica.nom}</h2>
        {mostrarDetalls && corea && <p>{corea}</p>}
        {mostrarDetalls && tecnica.traduccio && <p>{tecnica.traduccio}</p>}
        {/* En Mode repàs, una fila destapada sense dades ha de respondre igualment */}
        {modeRepas && revelada && !corea && !tecnica.traduccio && (
          <IonText color="medium">
            <p>Encara no hi ha la traducció</p>
          </IonText>
        )}
      </IonLabel>
      {dominada && <IonIcon icon={checkmarkCircle} color="success" slot="end" aria-label="La domino" />}
    </IonItem>
  );
}
