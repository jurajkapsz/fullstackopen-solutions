import Person from "./Person";

const Persons = ({ persons }) => (
  <ul>
    {persons.map(({ name, number, id }) => (
      <Person key={id} name={name} number={number} />
    ))}
  </ul>
);

export default Persons;
