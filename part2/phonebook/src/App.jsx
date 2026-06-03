import { useState } from "react";

const App = () => {
  const [persons, setPersons] = useState([{ name: "Arto Hellas" }]);
  const [newName, setNewName] = useState("");

  const handleFormSubmit = (event) => {
    event.preventDefault();

    const name = newName.trim();

    if (!name) return; // Prevent submitting empty values

    setPersons((prev) => prev.concat({ name }));
    setNewName("");
  };

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  };

  return (
    <div>
      <h1>Phonebook App</h1>
      <section>
        <h2>Phonebook</h2>
        <form onSubmit={handleFormSubmit}>
          <p>
            <label htmlFor="nameField">Name:</label>
            <br />
            <input
              type="text"
              name="name"
              id="nameField"
              value={newName}
              onChange={handleNameChange}
              required
            />
          </p>
          <div>
            <button>Add</button>
          </div>
        </form>
      </section>
      <section>
        <h2>Numbers</h2>
        <ul>
          {persons.map(({ name }) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default App;
