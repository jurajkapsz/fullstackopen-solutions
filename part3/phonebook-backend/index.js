const express = require("express");

const PORT = 3001;

const phonebook = [
  {
    id: "1",
    name: "Arto Hellas",
    number: "040-123456",
  },
  {
    id: "2",
    name: "Ada Lovelace",
    number: "39-44-5323523",
  },
  {
    id: "3",
    name: "Dan Abramov",
    number: "12-43-234345",
  },
  {
    id: "4",
    name: "Mary Poppendieck",
    number: "39-23-6423122",
  },
];

const app = express();

app.get("/", (_request, response) => {
  response.json({
    message: "Welcome to Phonebook REST API server.",
  });
});

app.get("/info", (_request, response) => {
  const phonebookSize = phonebook.length;
  const personsWord = phonebookSize === 1 ? "person" : "people";

  response.send(`
    <p>Phonebook has info about ${phonebookSize} ${personsWord}.</p>
    <p>${new Date()}</p>
    `);
});

app.get("/api/persons", (_request, response) => {
  response.json(phonebook);
});

app.get("/api/persons/:id", (request, response) => {
  const { id } = request.params;
  const person = phonebook.find((person) => person.id === id);

  if (person) {
    response.json(person);
  } else {
    response.status(404).json({ error: "person not found" });
  }
});

app.delete("/api/persons/:id", (request, response) => {
  const { id } = request.params;
  const personIndex = phonebook.findIndex((person) => person.id === id);

  if (personIndex !== -1) {
    phonebook.splice(personIndex, 1);
  }

  response.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}...`);
});
