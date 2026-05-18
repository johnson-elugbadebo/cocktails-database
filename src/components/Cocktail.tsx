import { Link } from 'react-router-dom';

interface CocktailProps {
  image: string;
  name: string;
  id: string;
  info: string;
  glass: string;
}

const Cocktail = ({ image, name, id, info, glass }: CocktailProps) => {
  return (
    <article className='cocktail'>
      <div className='img-container'>
        <img src={image} alt={name} />
      </div>
      <div className='cocktail-footer'>
        <h3>{name}</h3>
        <h4>{glass}</h4>
        <p>{info}</p>
        <Link to={`/cocktail/${id}`} className='btn btn-primary'>
          details
        </Link>
      </div>
    </article>
  );
};

export default Cocktail;
