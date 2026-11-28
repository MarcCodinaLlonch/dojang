import type { Categoria, Cinturo, CinturoResum, Nombre, Paraula, Poomsae, Tecnica } from '../types/dojang';

export const API_URL = 'https://marccodinallonch.github.io/dojang-api/api/';

// GitHub Pages respon amb CORS obert, així que n'hi ha prou amb fetch (sense CapacitorHttp)
async function getJson<T>(path: string, errorMessage: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(API_URL + path);
  } catch {
    // fetch només falla així quan no hi ha xarxa o el servidor no respon
    throw new Error(`${errorMessage}. Comprova la connexió i torna-ho a provar.`);
  }
  // GitHub Pages respon 404 quan el fitxer (p. ex. un id de tècnica) no existeix
  if (response.status === 404) throw new Error(`${errorMessage}: no existeix.`);
  if (!response.ok) throw new Error(`${errorMessage} (HTTP ${response.status}).`);
  return response.json() as Promise<T>;
}

export function fetchCategories(): Promise<Categoria[]> {
  return getJson('categories.json', "No s'han pogut carregar les categories");
}

export function fetchTecniques(): Promise<Tecnica[]> {
  return getJson('tecniques.json', "No s'han pogut carregar les tècniques");
}

export function fetchTecnica(id: number): Promise<Tecnica> {
  return getJson(`tecniques/${id}.json`, "No s'ha pogut carregar la tècnica");
}

export function fetchPoomsaes(): Promise<Poomsae[]> {
  return getJson('poomsaes.json', "No s'han pogut carregar les poomsaes");
}

export function fetchCinturons(): Promise<CinturoResum[]> {
  return getJson('cinturons.json', "No s'han pogut carregar els cinturons");
}

export function fetchCinturo(id: number): Promise<Cinturo> {
  return getJson(`cinturons/${id}.json`, "No s'han pogut carregar els requisits del cinturó");
}

export function fetchVocabulari(): Promise<Paraula[]> {
  return getJson('vocabulari.json', "No s'ha pogut carregar el vocabulari");
}

export function fetchNombres(): Promise<Nombre[]> {
  return getJson('nombres.json', "No s'han pogut carregar els números");
}
