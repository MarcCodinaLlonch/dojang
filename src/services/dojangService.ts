import type { Categoria, Cinturo, CinturoResum, Nombre, Paraula, Poomsae, Tecnica } from '../types/dojang';

export const API_URL = 'https://marccodinallonch.github.io/dojang-api/api/';

// Amb mala cobertura, una petició pot no acabar mai: als 10 s es talla i es mostra l'error
const TEMPS_MAXIM_MS = 10_000;

// La pàgina de detall el compara per no oferir "Torna-ho a provar" (no serviria de res)
export const TECNICA_NO_EXISTEIX = 'Aquesta tècnica no existeix.';

// GitHub Pages respon amb CORS obert, així que n'hi ha prou amb fetch (sense CapacitorHttp)
async function getJson(path: string, errorMessage: string, missatgeNoExisteix?: string): Promise<unknown> {
  const controller = new AbortController();
  const temporitzador = setTimeout(() => controller.abort(), TEMPS_MAXIM_MS);
  try {
    let response: Response;
    try {
      response = await fetch(API_URL + path, { signal: controller.signal });
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        throw new Error(`${errorMessage}: l'API tarda massa a respondre. Torna-ho a provar.`, { cause: err });
      }
      // fetch només falla així quan no hi ha xarxa o el servidor no respon
      throw new Error(`${errorMessage}. Comprova la connexió i torna-ho a provar.`, { cause: err });
    }
    // GitHub Pages respon 404 quan el fitxer (p. ex. un id de tècnica) no existeix
    if (response.status === 404) throw new Error(missatgeNoExisteix ?? `${errorMessage}: no existeix.`);
    if (!response.ok) throw new Error(`${errorMessage} (HTTP ${response.status}).`);
    try {
      return await response.json();
    } catch {
      // P. ex. la pàgina HTML d'una wifi amb inici de sessió, que respon 200 però no és JSON
      throw new Error(`${errorMessage}: la resposta no és vàlida. Torna-ho a provar.`);
    }
  } finally {
    clearTimeout(temporitzador);
  }
}

// === Transformació del JSON cru als models de types/ (com parseFeed a classe) ===
// Els camps que falten prenen un valor per defecte i els elements sense id es descarten

type Cru = Record<string, unknown>;

function esObjecte(valor: unknown): valor is Cru {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

function llegirLlista(data: unknown): Cru[] {
  return Array.isArray(data) ? data.filter(esObjecte) : [];
}

function text(valor: unknown): string {
  return typeof valor === 'string' ? valor : '';
}

function nombre(valor: unknown): number {
  return typeof valor === 'number' ? valor : 0;
}

function ids(valor: unknown): number[] {
  return Array.isArray(valor) ? valor.filter((id): id is number => typeof id === 'number') : [];
}

function parseCategoria(item: Cru): Categoria | null {
  if (!text(item.id)) return null;
  return {
    id: text(item.id),
    nom: text(item.nom),
    hangul: text(item.hangul),
    fonetica: text(item.fonetica),
    traduccio: text(item.traduccio),
  };
}

function parseTecnica(item: Cru): Tecnica | null {
  if (typeof item.id !== 'number') return null;
  return {
    id: item.id,
    nom: text(item.nom),
    hangul: text(item.hangul),
    fonetica: text(item.fonetica),
    traduccio: text(item.traduccio),
    categoria: text(item.categoria),
    grau: nombre(item.grau),
    video: text(item.video) || undefined,
    imatge: text(item.imatge) || undefined,
  };
}

function parsePoomsae(item: Cru): Poomsae | null {
  if (typeof item.id !== 'number') return null;
  return {
    id: item.id,
    nom: text(item.nom),
    hangul: text(item.hangul),
    fonetica: text(item.fonetica),
    significat: text(item.significat),
    cinturo: nombre(item.cinturo),
    video: text(item.video),
  };
}

function parseCinturoResum(item: Cru): CinturoResum | null {
  if (typeof item.id !== 'number') return null;
  return {
    id: item.id,
    nom: text(item.nom),
    tipus: item.tipus === 'dan' ? 'dan' : 'gup',
    ordre: nombre(item.ordre),
  };
}

function parseCinturo(item: Cru): Cinturo | null {
  const resum = parseCinturoResum(item);
  if (!resum) return null;
  return {
    ...resum,
    poomsaes: ids(item.poomsaes),
    tecniques: ids(item.tecniques),
    requisits: text(item.requisits),
    poomsaeObligatoria: typeof item.poomsaeObligatoria === 'number' ? item.poomsaeObligatoria : undefined,
  };
}

function parseParaula(item: Cru): Paraula | null {
  if (typeof item.id !== 'number') return null;
  return {
    id: item.id,
    nom: text(item.nom),
    hangul: text(item.hangul),
    fonetica: text(item.fonetica),
    significat: text(item.significat),
    tipus: text(item.tipus),
  };
}

function parseNombre(item: Cru): Nombre | null {
  if (typeof item.id !== 'number') return null;
  return {
    id: item.id,
    valor: nombre(item.valor),
    coreaHangul: text(item.coreaHangul),
    coreaFonetica: text(item.coreaFonetica),
    sinoHangul: text(item.sinoHangul),
    sinoFonetica: text(item.sinoFonetica),
  };
}

// Aplica el parse a cada element i treu els que no són vàlids
function parseLlista<T>(data: unknown, parse: (item: Cru) => T | null): T[] {
  return llegirLlista(data)
    .map(parse)
    .filter((item): item is T => item !== null);
}

// Detall per id: si l'objecte no és vàlid, error en lloc de pintar una pantalla trencada
function parseDetall<T>(data: unknown, parse: (item: Cru) => T | null, errorMessage: string): T {
  const item = esObjecte(data) ? parse(data) : null;
  if (!item) throw new Error(`${errorMessage}: la resposta no és vàlida. Torna-ho a provar.`);
  return item;
}

// === Funcions que criden les pàgines ===

export async function fetchCategories(): Promise<Categoria[]> {
  return parseLlista(await getJson('categories.json', "No s'han pogut carregar les categories"), parseCategoria);
}

export async function fetchTecniques(): Promise<Tecnica[]> {
  return parseLlista(await getJson('tecniques.json', "No s'han pogut carregar les tècniques"), parseTecnica);
}

export async function fetchTecnica(id: number): Promise<Tecnica> {
  const errorMessage = "No s'ha pogut carregar la tècnica";
  return parseDetall(
    await getJson(`tecniques/${id}.json`, errorMessage, TECNICA_NO_EXISTEIX),
    parseTecnica,
    errorMessage,
  );
}

export async function fetchPoomsaes(): Promise<Poomsae[]> {
  return parseLlista(await getJson('poomsaes.json', "No s'han pogut carregar les poomsaes"), parsePoomsae);
}

export async function fetchCinturons(): Promise<CinturoResum[]> {
  return parseLlista(await getJson('cinturons.json', "No s'han pogut carregar els cinturons"), parseCinturoResum);
}

export async function fetchCinturo(id: number): Promise<Cinturo> {
  const errorMessage = "No s'han pogut carregar els requisits del cinturó";
  return parseDetall(await getJson(`cinturons/${id}.json`, errorMessage), parseCinturo, errorMessage);
}

export async function fetchVocabulari(): Promise<Paraula[]> {
  return parseLlista(await getJson('vocabulari.json', "No s'ha pogut carregar el vocabulari"), parseParaula);
}

export async function fetchNombres(): Promise<Nombre[]> {
  return parseLlista(await getJson('nombres.json', "No s'han pogut carregar els números"), parseNombre);
}
