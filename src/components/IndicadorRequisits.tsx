import { estilCinturo } from '../data/dojang';

import './IndicadorRequisits.css';

interface IndicadorRequisitsProps {
  cinturo: number; // id del cinturó de l'API (per al color)
  dominats: number;
  total: number;
}

// Mig cercle amb els requisits dominats (tècniques + poomsaes del cinturó), del color del cinturó.
// pathLength="100" fa que l'arc mesuri 100 i el percentatge es pugui pintar directament amb stroke-dasharray
export default function IndicadorRequisits({ cinturo, dominats, total }: IndicadorRequisitsProps): React.JSX.Element {
  const percentatge = total > 0 ? (dominats / total) * 100 : 0;
  const { color } = estilCinturo(cinturo);

  return (
    <div className={`indicador-requisits indicador-requisits-${color}`}>
      <svg viewBox="0 0 120 66" aria-hidden="true">
        <path className="indicador-requisits-fons" d="M 10 60 A 50 50 0 0 1 110 60" pathLength={100} />
        {/* Amb 0 dominats no es pinta: la punta arrodonida deixaria un punt de color */}
        {dominats > 0 && (
          <path
            className="indicador-requisits-arc"
            d="M 10 60 A 50 50 0 0 1 110 60"
            pathLength={100}
            strokeDasharray={`${percentatge} 100`}
          />
        )}
      </svg>
      <p className="indicador-requisits-text" aria-label={`${dominats} de ${total} requisits dominats`}>
        <strong>
          {dominats}/{total}
        </strong>
        <span>Requisits</span>
      </p>
    </div>
  );
}
