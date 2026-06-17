const express = require("express");
const Contact = require("./models/contact");
const morgan = require("morgan");

const PORT = process.env.PORT || 3001;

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

app.use(express.json());

morgan.token("body", (request) => {
  // PUT, PATCH requests not implemented/tested in API
  if (request.method !== "POST") return "";

  const body = request.body ?? {};
  const logData = { ...body };

  if (Object.hasOwn(logData, "name")) {
    logData.name = "[REDACTED]";
  }

  if (Object.hasOwn(logData, "number")) {
    logData.number = "[REDACTED]";
  }

  return JSON.stringify(logData);
});

app.use(
  morgan(":method :url :status :res[content-length] :response-time ms :body"),
);

app.use(express.static("./dist"));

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
  Contact.find({})
    .then((result) => {
      response.json(result);
    })
    .catch((error) => {
      response.status(500).json({
        error: error.message,
      });
    });
});

app.post("/api/persons", (request, response) => {
  const name = request.body.name?.trim();
  const number = request.body.number?.trim();

  if (!name) {
    return response.status(400).json({
      error: "name must be present",
    });
  }

  if (!number) {
    return response.status(400).json({
      error: "number must be present",
    });
  }

  const isDuplicateName = phonebook.some(
    (person) => person.name.toLowerCase() === name.toLowerCase(),
  );

  if (isDuplicateName) {
    return response.status(400).json({
      error: "name must be unique",
    });
  }

  const newPerson = {
    id: Math.floor(Math.random() * 1_000_000_000).toString(),
    name,
    number,
  };

  phonebook.push(newPerson);

  response.json(newPerson);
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

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}...`);
});

function errorHandler(error, _request, response, next) {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    console.error("ERROR: malformed json");
    return response.status(400).json({ error: "malformed json" });
  }

  next(error);
}
