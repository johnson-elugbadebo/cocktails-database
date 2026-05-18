import type { AppContextType, Cocktail, CocktailAPI } from '@/utils/types.ts';
import { type PropsWithChildren, createContext, useCallback, useContext, useEffect, useState } from 'react';

const url = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s=';
const AppContext = createContext<AppContextType | undefined>(undefined);

const AppProvider = ({ children }: PropsWithChildren) => {
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('b');
  const [cocktails, setCocktails] = useState<Cocktail[]>([]);

  // You can use useCallback if you get an error that says that useEffect with fetchdrinks has a missing dependency
  // With useCallback, every time searchTerm changes, the component creates from scratch fetchDrinks function
  // Then you can add fetchDrinks as a dependency, along with searchTerm, for the useEffect below.

  const fetchDrinks = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetch(`${url}${searchTerm}`);
      const data = await response.json();
      const { drinks } = data;
      if (drinks) {
        const newCocktails: Cocktail[] = drinks.map((item: CocktailAPI) => {
          const { idDrink, strDrink, strDrinkThumb, strAlcoholic, strGlass } = item;
          return {
            id: idDrink,
            name: strDrink,
            image: strDrinkThumb,
            info: strAlcoholic,
            glass: strGlass,
          };
        });
        setCocktails(newCocktails);
      } else {
        setCocktails([]);
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    fetchDrinks();
  }, [searchTerm, fetchDrinks]);

  return <AppContext.Provider value={{ loading, cocktails, setSearchTerm }}>{children}</AppContext.Provider>;
};
// make sure use
export const useGlobalContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useGlobalContext must be used within AppProvider');
  }
  return context;
};

export { AppContext, AppProvider };
