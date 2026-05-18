export interface CocktailAPI {
  idDrink: string;
  strDrink: string;
  strDrinkThumb: string;
  strAlcoholic: string;
  strGlass: string;
  [key: string]: unknown;
}

export interface Cocktail {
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
