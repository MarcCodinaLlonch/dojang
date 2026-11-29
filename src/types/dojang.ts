// Models de la Dojang API (veure docs/03-api.md)

export interface Categoria {
  id: string;
  nom: string;
  hangul: string;
  fonetica: string;
  traduccio: string;
}

export interface Tecnica {
  id: number;
  nom: string;
  hangul: string;
  fonetica: string;
  traduccio: string;
  categoria: string; // id de la Categoria
  grau: number; // 1 = 1r Dan, 2 = 2n Dan (inclou les de 1r)
  video?: string; // només ve al detall; pot ser buit
}

export interface Poomsae {
  id: number;
  nom: string;
  hangul: string;
  fonetica: string;
  significat: string;
  video: string;
}

export interface CinturoResum {
  id: number;
  nom: string;
  tipus: 'gup' | 'dan';
  ordre: number;
}

export interface Cinturo extends CinturoResum {
  grau: number; // el grau de Tecnica que entra a l'examen (filtre "Examen" de Tècniques)
  poomsaes: number[];
  tecniques: number[];
  requisits: string;
  poomsaeObligatoria?: number;
}

export interface Paraula {
  id: number;
  nom: string;
  hangul: string;
  fonetica: string;
  significat: string;
  tipus: string;
}

export interface Nombre {
  id: number;
  valor: number;
  coreaHangul: string;
  coreaFonetica: string;
  sinoHangul: string;
  sinoFonetica: string;
}
