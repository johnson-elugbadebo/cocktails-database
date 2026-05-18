const About = () => {
  return (
    <section className='section about-section'>
      <h1 className='section-title'>about the data</h1>
      <p>
        This site accesses the TheCocktailDB, which is a free, crowd-sourced database of drinks and cocktails from around the world, currently hosting
        636 drinks and 489 ingredients with full images for each. It offers a public REST API that developers can use to query cocktails by name,
        ingredient, category, and more, with a premium tier available for a one-time $10 lifetime fee. The site allows browsing by alphabetical index,
        popular drinks (like Mojito, Negroni, and Margarita), or popular ingredients (Vodka, Gin, Rum, Tequila). With over 248 supporters, the project
        is community-driven and freely available to anyone building cocktail-related applications.
      </p>
    </section>
  );
};

export default About;
