import { useState, useEffect } from "react";
import axios from "axios";
import PersonForm from "./components/PersonForm";
import Filter from "./components/Filter";
import Persons from "./components/Persons";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [nameFilter, setNameFilter] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3001/persons").then((response) => {
      setPersons(response.data);
    });
    // Formal error handling is introduced later in the course
    // .catch((error) => {
    //   console.error(
    //     `Error: Could not retrieve data from server. ${error.message}`,
    //   );
    // });
  }, []);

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

    axios
      .post("http://localhost:3001/persons", { name, number })
      .then((response) => {
        setPersons((prev) => prev.concat(response.data));
        setNewName("");
        setPhoneNumber("");
      });
    // Formal error handling is introduced later in the course
    // .catch((error) => {
    //   console.error("Error creating entry:", error);
    // });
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
