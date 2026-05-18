interface Cocktail {
  id: string;
  name: string;
  image: string;
  info: string;
  glass: string;
}

export interface AppContextType {
  loading: boolean;
  cocktails: Cocktail[];
  setSearchTerm: (term: string) => void;
}
