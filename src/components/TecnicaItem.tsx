import { IonIcon, IonItem, IonLabel } from '@ionic/react';

import { iconaCategoria, textCorea } from '../data/dojang';
import type { Tecnica } from '../types/dojang';

interface TecnicaItemProps {
  tecnica: Tecnica;
}

export default function TecnicaItem({ tecnica }: TecnicaItemProps): React.JSX.Element {
  const corea = textCorea(tecnica.hangul, tecnica.fonetica);

  return (
    <IonItem button detail routerLink={`/tecniques/${tecnica.id}`}>
      <IonIcon aria-hidden="true" icon={iconaCategoria(tecnica.categoria)} color="primary" slot="start" />
      <IonLabel>
        <h2>{tecnica.nom}</h2>
        {corea && <p>{corea}</p>}
        {tecnica.traduccio && <p>{tecnica.traduccio}</p>}
      </IonLabel>
    </IonItem>
  );
}
