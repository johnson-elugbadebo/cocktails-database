import { type FormEvent, useEffect, useRef } from 'react';
import { useGlobalContext } from '../context';

const SearchForm = () => {
  const { setSearchTerm } = useGlobalContext();

  // Creating search form with uncontrolled inputs
  // const searchValue = React.useRef('');
  const searchValue = useRef<HTMLInputElement>(null);

  useEffect(() => {
    searchValue.current?.focus();
  }, []);

  const searchCocktail = () => {
    setSearchTerm(searchValue.current?.value || '');
  };

  // Prevents the component from re-rendering when you press enter
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <section className='section search'>
      <form className='search-form' onSubmit={handleSubmit}>
        <div className='form-control'>
          <label htmlFor='name'>search your favorite cocktail</label>
          <input type='text' id='name' ref={searchValue} onChange={searchCocktail} />
        </div>
      </form>
    </section>
  );
};

export default SearchForm;
