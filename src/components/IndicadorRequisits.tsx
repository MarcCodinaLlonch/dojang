import { estilCinturo } from '../data/dojang';

import './IndicadorRequisits.css';

interface IndicadorRequisitsProps {
  cinturo: number; // id del cinturó de l'API (per al color)
  dominats: number;
  total: number;
}

// Cercle amb els requisits dominats (tècniques + poomsaes del cinturó), del color del cinturó.
// pathLength="100" fa que el cercle mesuri 100 i el percentatge es pugui pintar directament amb stroke-dasharray
export default function IndicadorRequisits({ cinturo, dominats, total }: IndicadorRequisitsProps): React.JSX.Element {
  const percentatge = total > 0 ? (dominats / total) * 100 : 0;
  const { color } = estilCinturo(cinturo);

  return (
    <div className={`indicador-requisits indicador-requisits-${color}`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="indicador-requisits-fons" cx="60" cy="60" r="52" />
        {/* Comença a dalt (girat -90°). Amb 0 dominats no es pinta: la punta arrodonida deixaria un punt */}
        {dominats > 0 && (
          <circle
            className="indicador-requisits-arc"
            cx="60"
            cy="60"
            r="52"
            pathLength={100}
            strokeDasharray={`${percentatge} 100`}
            transform="rotate(-90 60 60)"
          />
        )}
      </svg>
      <p className="indicador-requisits-text" aria-label={`${dominats} de ${total} requisits dominats`}>
        <strong>
          {dominats}/{total}
        </strong>
        <span>Requisits completats</span>
      </p>
    </div>
  );
}
