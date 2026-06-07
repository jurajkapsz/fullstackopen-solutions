import { useState, useEffect } from "react";
import axios from "axios";
import Country from "./components/Country";

function App() {
  const [countries, setCountries] = useState([]);
  const [findCountry, setFindCountry] = useState("");
  const [selectCountry, setSelectCountry] = useState(null);

  const foundCountries = findCountry
    ? countries
        .filter(({ name }) =>
          name.toLowerCase().includes(findCountry.toLowerCase()),
        )
        // Sort the list alphabetically by `name` in ascending order
        .sort((a, b) => a.name.localeCompare(b.name))
    : [];

  const handleFindCountryChange = (event) => {
    setFindCountry(event.target.value);
    setSelectCountry(null);
  };

  const countryToShow =
    foundCountries.length === 1
      ? foundCountries[0]
      : foundCountries.find(({ id }) => id === selectCountry);

  useEffect(() => {
    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((response) => {
        setCountries(
          response.data.map(
            (
              {
                name,
                capital,
                capitalInfo,
                region,
                area,
                flag,
                flags,
                population,
                languages,
              },
              index,
            ) => ({
              id: index,
              name: name.common,
              capital: {
                name: (Array.isArray(capital) && capital[0]) || capital,
                coords: {
                  lat: capitalInfo.latlng?.[0],
                  lng: capitalInfo.latlng?.[1],
                },
              },
              region,
              area,
              flag: { unicode: flag, svg: flags.svg },
              population,
              languages:
                typeof languages === "object" && !Array.isArray(languages)
                  ? [...Object.values(languages)]
                  : [],
            }),
          ),
        );
      })
      .catch((error) => {
        console.error(`Error getting countries data`, error);
      });
  }, []);

  return (
    <>
      <h1>Countries</h1>
      <p>
        <label htmlFor="finder">Find country:</label>
        <br />
        <input
          type="text"
          id="finder"
          value={findCountry}
          onChange={handleFindCountryChange}
        />
      </p>
      {foundCountries.length > 10 && (
        <p>
          <mark>Too many matches, specify another filter</mark>
        </p>
      )}
      {foundCountries.length > 1 && foundCountries.length <= 10 && (
        <ul>
          {foundCountries.map(({ id, name }) => (
            <li key={id}>
              {name} <button onClick={() => setSelectCountry(id)}>Show</button>
            </li>
          ))}
        </ul>
      )}
      {countryToShow && <Country country={countryToShow} />}
    </>
  );
}

export default App;
