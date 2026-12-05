import {
  accessibilityOutline,
  arrowUpOutline,
  flashOutline,
  handLeftOutline,
  helpCircleOutline,
  shieldOutline,
  sparklesOutline,
} from 'ionicons/icons';

// Icona de cada categoria de l'API (per id), totes d'Ionicons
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

// Nom del camp "grau" de les tècniques (el primer cinturó on surten) i id del cinturó a l'API
const GRAUS = [
  { valor: 1, nom: 'Groc', cinturo: 1 },
  { valor: 2, nom: 'Taronja', cinturo: 2 },
  { valor: 3, nom: 'Verd', cinturo: 3 },
  { valor: 4, nom: 'Blau', cinturo: 4 },
  { valor: 5, nom: 'Vermell', cinturo: 5 },
  { valor: 6, nom: '1r Dan', cinturo: 101 },
  { valor: 7, nom: '2n Dan', cinturo: 102 },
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

// Nom d'un cinturó a partir del seu id de l'API (p. ex. el camp "cinturo" de les poomsaes)
export function nomCinturo(id: number): string {
  return GRAUS.find((item) => item.cinturo === id)?.nom ?? '';
}

// Afegeix l'element a la llista si no hi és i el treu si hi és (dominades, files destapades del Mode repàs)
export function toggleId<T>(ids: T[], id: T): T[] {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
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
