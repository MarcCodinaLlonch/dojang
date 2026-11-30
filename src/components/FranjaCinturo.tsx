import { estilCinturo } from '../data/dojang';

import './FranjaCinturo.css';

interface FranjaCinturoProps {
  id: number; // id del cinturó de l'API
}

// Cinturó dibuixat amb CSS: banda del color amb costures i, als Dans, barres daurades.
// És decoratiu: el nom del cinturó ja surt en text al costat
export default function FranjaCinturo({ id }: FranjaCinturoProps): React.JSX.Element {
  const { color, barres } = estilCinturo(id);

  return (
    <div className={`franja-cinturo franja-cinturo-${color}`} aria-hidden="true">
      {Array.from({ length: barres }, (_, index) => (
        <span key={index} className="franja-cinturo-barra" />
      ))}
    </div>
  );
}
