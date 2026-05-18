import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Loading from '../components/Loading';

const url = 'https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=';

interface CocktailDetails {
  name: string;
  image: string;
  info: string;
  category: string;
  glass: string;
  instructions: string;
  ingredients: string[];
 }

const SingleCocktail = () => {
  const { id } = useParams<{ id: string }>();

  const [loading, setLoading] = useState(false);
  const [cocktail, setCocktail] = useState<CocktailDetails | null>(null);

  // Set useEffect so every time the component renders, we fetch the details about the specific coctail

  useEffect(() => {
    if (!id) {
      setCocktail(null);
      return;
    }
    setLoading(true);
    async function getCocktail() {
      try {
        const response = await fetch(`${url}${id}`);
        const data = await response.json();
        console.log(data);
        if (data.drinks) {
          const {
            strDrink: name,
            strDrinkThumb: image,
            strAlcoholic: info,
            strCategory: category,
            strGlass: glass,
            strInstructions: instructions,
            // strIngredient1,
            // strIngredient2,
            // strIngredient3,
            // strIngredient4,
            // strIngredient5,
          } = data.drinks[0];
          const ingredients: string[] = [];
          for (let i = 1; i <= 15; i++) {
            const ingredient = data.drinks[0][`strIngredient${i}`];
            if (ingredient) ingredients.push(ingredient);
          }
          // const ingredients = [
          //   strIngredient1,
          //   strIngredient2,
          //   strIngredient3,
          //   strIngredient4,
          //   strIngredient5,
          // ];
          const newCocktail = {
            name: name,
            image: image,
            info: info,
            category: category,
            glass: glass,
            instructions: instructions,
            ingredients: ingredients,
          };
          setCocktail(newCocktail);
        } else {
          setCocktail(null);
        }
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    }

    getCocktail();
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (!cocktail) {
    return <h2 className='section-title'>no cocktail to display</h2>;
  }

  // Desctructure cocktail props from state value
  const { name, image, info, category, glass, instructions, ingredients } = cocktail;

  return (
    <section className='section cocktail-section'>
      <Link to='/' className='btn btn-primary'>
        back home
      </Link>
      <h2 className='section-title'>{name}</h2>
      <div className='drink'>
        <img src={image} alt={name} />
        <div className='drink-info'>
          <p>
            <span className='drink-data'>name :</span>
            {name}
          </p>
          <p>
            <span className='drink-data'>category :</span>
            {category}
          </p>
          <p>
            <span className='drink-data'>info :</span>
            {info}
          </p>
          <p>
            <span className='drink-data'>glass :</span>
            {glass}
          </p>

          <p>
            <span className='drink-data'>ingredients :</span>
            {ingredients.map((item, index) => {
              return item ? (
                <span key={index}>
                  {item}
                  {index < ingredients.length - 1 ? ', ' : ''}
                </span>
              ) : null;
            })}
          </p>

          <p>
            <span className='drink-data'>instructions :</span>
            {instructions}
          </p>
        </div>
      </div>
    </section>
  );
};

export default SingleCocktail;
