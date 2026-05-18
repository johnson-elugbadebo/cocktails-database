import { useGlobalContext } from '../context';
import Cocktail from './Cocktail';
import Loading from './Loading';

const CocktailList = () => {
  const { cocktails, loading } = useGlobalContext();

  if (loading) {
    return <Loading />;
  }

  if (cocktails.length < 1) {
    return <h2 className='section-title'>No cocktails match your search</h2>;
  }

  return (
    <section className='section'>
      <h2 className='section-title'>cocktail</h2>
      <div className='cocktails-center'>
        {cocktails.map(item => {
          return <Cocktail key={item.id} {...item} />;
        })}
      </div>
    </section>
  );
};

export default CocktailList;
