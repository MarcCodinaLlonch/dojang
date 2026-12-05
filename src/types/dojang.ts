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
  grau: number; // primer cinturó on surt: 1 Groc … 5 Vermell, 6 1r Dan, 7 2n Dan
  video?: string; // només ve al detall; pot ser buit
  imatge?: string; // només ve al detall; ruta relativa a l'API (p. ex. "imatges/ap-chagui.webp"); pot ser buida
}

export interface Poomsae {
  id: number;
  nom: string;
  hangul: string;
  fonetica: string;
  significat: string;
  cinturo: number; // id del cinturó al qual pertany (franja i nom a Poomsaes)
  video: string;
}

export interface CinturoResum {
  id: number;
  nom: string;
  tipus: 'gup' | 'dan';
  ordre: number;
}

export interface Cinturo extends CinturoResum {
  poomsaes: number[];
  tecniques: number[]; // les que entren a l'examen (filtre "Examen" de Tècniques)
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
