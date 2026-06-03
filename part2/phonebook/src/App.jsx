import { useState } from "react";
import PersonForm from "./components/PersonForm";
import Filter from "./components/Filter";
import Persons from "./components/Persons";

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
        <PersonForm
          onSubmit={handleFormSubmit}
          newName={newName}
          phoneNumber={phoneNumber}
          handleNameChange={handleNameChange}
          handlePhoneChange={handlePhoneChange}
        />
      </section>
      <section>
        <h2>Numbers</h2>
        <Filter
          value={nameFilter}
          handleFilterChange={handleFilterByNameChange}
        />
        <Persons persons={shownPersons} />
      </section>
    </div>
  );
};

export default App;
