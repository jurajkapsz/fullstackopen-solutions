import { useState, useEffect } from "react";
import personsService from "./services/persons";
import PersonForm from "./components/PersonForm";
import Filter from "./components/Filter";
import Persons from "./components/Persons";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [nameFilter, setNameFilter] = useState("");

  useEffect(() => {
    personsService.getAll().then(setPersons);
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

    const matchingPersonIndex = persons.findIndex(hasSameName);
    const hasMatchingPerson = matchingPersonIndex > -1;

    if (hasMatchingPerson) {
      const foundPerson = persons[matchingPersonIndex];

      if (foundPerson.number !== number) {
        if (
          confirm(
            `${foundPerson.name} is already added to phonebook, replace the old number with a new one?`,
          )
        ) {
          personsService
            .update(foundPerson.id, { ...foundPerson, number })
            .then((updatedPersonData) => {
              setPersons((prev) =>
                prev.map((person) =>
                  person.id === foundPerson.id ? updatedPersonData : person,
                ),
              );
              setNewName("");
              setPhoneNumber("");
            });
          // Formal error handling is introduced later in the course
          // .catch((error) => {
          // console.error(`Error updating entry ID ${foundPerson.id}:`, error);
          // });
        }
      } else {
        alert(`${name} is already added to phonebook`);
      }

      return;
    }

    personsService.create({ name, number }).then((newPersonData) => {
      setPersons((prev) => prev.concat(newPersonData));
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

  const handleDeletePerson = (person) => {
    if (confirm(`Delete ${person.name}?`)) {
      personsService.remove(person.id).then(() => {
        setPersons((prev) => prev.filter(({ id }) => id !== person.id));
      });
      // Formal error handling is introduced later in the course
      // .catch((error) => {
      // console.error(`Error deleting entry ID ${person.id}:`, error);
      // });
    }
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
        <Persons persons={shownPersons} handleDelete={handleDeletePerson} />
      </section>
    </div>
  );
};

export default App;
