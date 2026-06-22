import { useState, useEffect } from "react";
import personsService from "./services/persons";
import PersonForm from "./components/PersonForm";
import Filter from "./components/Filter";
import Persons from "./components/Persons";
import Notification from "./components/Notification";

const App = () => {
  // Working data state
  const [persons, setPersons] = useState([]);

  // Controlled form field states
  const [newName, setNewName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  // Filter state
  const [nameFilter, setNameFilter] = useState("");

  // Notification states
  const [message, setMessage] = useState({});
  // A state for holding `setTimeout` timer identifier;
  // this helps to reset the notification timeout, if another
  // message should be shown before the previous message exspired.
  // We should use `useRef` hook for this kind of value
  // and use case, but that hook will be introduced later, e.g.:
  // 1. const timeoutRef = useRef(null);
  // 2. then `timeoutRef.current` as a reference for the stored value
  const [timeoutId, setTimeoutId] = useState(null);

  const showNotification = (message) => {
    if (timeoutId) clearTimeout(timeoutId);

    setMessage(message);

    setTimeoutId(
      setTimeout(() => {
        setMessage({});
      }, 5000),
    );
  };

  useEffect(() => {
    personsService
      .getAll()
      .then(setPersons)
      .catch((error) => {
        showNotification({
          text: `Error: Could not retrieve data from server. ${error.message}`,
          status: "error",
        });
      });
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

              showNotification({
                text: `${foundPerson.name} was updated successfully.`,
                status: "success",
              });
            })
            .catch((error) => {
              if (error.message.includes("404")) {
                showNotification({
                  text: `Information of ${foundPerson.name} has already been removed from server.`,
                  status: "error",
                });
                setPersons(
                  persons.filter((person) => person.id !== foundPerson.id),
                );
              } else {
                showNotification({
                  text: `Error updating ${name}: ${error.response.data.error}`,
                  status: "error",
                });
              }
            });
        }
      } else {
        showNotification({
          text: `${name} is already added to phonebook.`,
        });
      }

      return;
    }

    personsService
      .create({ name, number })
      .then((newPersonData) => {
        setPersons((prev) => prev.concat(newPersonData));

        setNewName("");
        setPhoneNumber("");

        showNotification({
          text: `${name} was added successfully.`,
          status: "success",
        });
      })
      .catch((error) => {
        showNotification({
          text: `Error creating new entry: ${error.response.data.error}`,
          status: "error",
        });
      });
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
      personsService
        .remove(person.id)
        .then(() => {
          setPersons((prev) => prev.filter(({ id }) => id !== person.id));

          showNotification({
            text: `${person.name} was deleted successfully.`,
            status: "success",
          });
        })
        .catch((error) => {
          if (error.message.includes("404")) {
            showNotification({
              text: `Information of ${person.name} has already been removed from server.`,
              status: "error",
            });
            setPersons((prev) => prev.filter(({ id }) => id !== person.id));
          } else {
            showNotification({
              text: `Error deleting ${person.name}: ${error.message}`,
              status: "error",
            });
          }
        });
    }
  };

  return (
    <>
      <Notification message={message} />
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
    </>
  );
};

export default App;
