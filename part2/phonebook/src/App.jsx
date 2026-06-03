import { useState } from "react";

const App = () => {
  const [persons, setPersons] = useState([
    { name: "Arto Hellas", number: "040-123456" },
    { name: "Ada Lovelace", number: "39-44-5323523" },
    { name: "Dan Abramov", number: "12-43-234345" },
    { name: "Mary Poppendieck", number: "39-23-6423122" },
  ]);
  const [newName, setNewName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [nameFilter, setNameFilter] = useState("");

  const shownPersons = persons.filter((person) =>
    person.name.toLowerCase().includes(nameFilter.toLowerCase()),
  );

  const handleFormSubmit = (event) => {
    event.preventDefault();

    const name = newName.trim();
    const number = phoneNumber.trim();

    if (!name) return; // Prevent submitting empty values

    const hasSameName = (person) =>
      person.name.toLowerCase() === name.toLowerCase();

    if (persons.some(hasSameName)) {
      alert(`${name} is already added to phonebook`);
      return;
    }

    setPersons((prev) => prev.concat({ name, number }));
    setNewName("");
    setPhoneNumber("");
  };

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  };

  const handlePhoneChange = (event) => {
    setPhoneNumber(event.target.value);
  };

  const handleFilterByNameChange = (event) => {
    setNameFilter(event.target.value);
  };

  return (
    <div>
      <h1>Phonebook App</h1>
      <section>
        <h2>Add new entry</h2>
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
          <p>
            <label htmlFor="phoneField">Number:</label>
            <br />
            <input
              type="tel"
              name="phone"
              id="phoneField"
              value={phoneNumber}
              onChange={handlePhoneChange}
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
        <p>
          <label htmlFor="filterByNameField">Filter by name:</label>
          <br />
          <input
            type="text"
            id="filterByNameField"
            value={nameFilter}
            onChange={handleFilterByNameChange}
          />
        </p>
        <ul>
          {shownPersons.map(({ name, number }) => (
            <li key={name}>
              {name} {number}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default App;
