import "./Country.css";
import Weather from "./Weather";

const Country = ({ country }) => {
  const { name, flag, region, capital, area, population, languages } = country;

  return (
    <article className="country">
      <h2 className="heading">
        {name} {flag.unicode}
      </h2>

      <dl className="data">
        <div>
          <dt>Region:</dt>
          <dd>{region}</dd>
        </div>

        <div>
          <dt>Area:</dt>
          <dd>
            {area.toLocaleString()} km<sup>2</sup>
          </dd>
        </div>

        <div>
          <dt>Population:</dt>
          <dd>{population.toLocaleString()}</dd>
        </div>

        <div>
          <dt>Capital:</dt>
          <dd>{capital.name}</dd>
        </div>

        <div>
          <dt>Languages:</dt>
          {languages.map((language) => (
            <dd key={language}>{language}</dd>
          ))}
        </div>
      </dl>

      <figure className="flag">
        <img src={flag.svg} alt="" />
        <figcaption>Flag of {name}</figcaption>
      </figure>

      <Weather coords={capital.coords} />
    </article>
  );
};

export default Country;
