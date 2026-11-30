import {
  accessibilityOutline,
  arrowUpOutline,
  flashOutline,
  handLeftOutline,
  helpCircleOutline,
  shieldOutline,
  sparklesOutline,
} from 'ionicons/icons';

// Icona de cada categoria de l'API (per id). Provisionals: es poden canviar
const ICONES_CATEGORIA: Record<string, string> = {
  sogui: accessibilityOutline,
  maki: shieldOutline,
  'gong-kiok': handLeftOutline,
  pum: sparklesOutline,
  'bal-kisul': flashOutline,
  tuio: arrowUpOutline,
};

// Valors "sense filtre" de Tècniques (els fan servir App.tsx, Tècniques i Inici)
export const TOTES = 'totes';
export const TOTS_ELS_EXAMENS = 0; // cap id de cinturó és 0

// Nom del camp "grau" de les tècniques (el primer cinturó on surten)
const GRAUS = [
  { valor: 1, nom: 'Groc' },
  { valor: 2, nom: 'Taronja' },
  { valor: 3, nom: 'Verd' },
  { valor: 4, nom: 'Blau' },
  { valor: 5, nom: 'Vermell' },
  { valor: 6, nom: '1r Dan' },
  { valor: 7, nom: '2n Dan' },
];

// Aspecte de cada cinturó de l'API (per id): color (classe de FranjaCinturo.css) i barres daurades dels Dans
const ESTILS_CINTURO: Record<number, { color: string; barres: number }> = {
  1: { color: 'groc', barres: 0 },
  2: { color: 'taronja', barres: 0 },
  3: { color: 'verd', barres: 0 },
  4: { color: 'blau', barres: 0 },
  5: { color: 'vermell', barres: 0 },
  101: { color: 'negre', barres: 1 },
  102: { color: 'negre', barres: 2 },
};

export function estilCinturo(id: number): { color: string; barres: number } {
  // Un cinturó nou de l'API surt negre i sense barres, mai sense franja
  return ESTILS_CINTURO[id] ?? { color: 'negre', barres: 0 };
}

export function iconaCategoria(id: string): string {
  // Si l'API afegeix una categoria nova, no es queda sense icona
  return ICONES_CATEGORIA[id] ?? helpCircleOutline;
}

export function nomGrau(grau: number): string {
  return GRAUS.find((item) => item.valor === grau)?.nom ?? `Grau ${grau}`;
}

// "한글 (fonètica)" sense parèntesis buits si falta algun camp
export function textCorea(hangul: string, fonetica: string): string {
  if (hangul && fonetica) return `${hangul} (${fonetica})`;
  return hangul || fonetica;
}

// Grups del diccionari (camp "tipus" del vocabulari), en l'ordre en què es mostren
export const GRUPS_VOCABULARI = [
  { tipus: 'dojang', nom: 'Al dojang' },
  { tipus: 'tecnica', nom: 'Tècniques' },
  { tipus: 'nivell', nom: 'Nivells' },
  { tipus: 'direccio', nom: 'Direccions' },
  { tipus: 'cos', nom: 'Parts del cos' },
];
