const Person = ({ person, handleDelete }) => (
  <li>
    {person.name} {person.number}{" "}
    <button onClick={() => handleDelete(person)}>Delete</button>
  </li>
);

export default Person;
