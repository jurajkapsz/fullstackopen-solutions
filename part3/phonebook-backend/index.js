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

app.get("/api/persons", (_request, response, next) => {
  Contact.find({})
    .then((result) => {
      response.json(result);
    })
    .catch(next);
});

app.post("/api/persons", (request, response, next) => {
  const name = request.body.name?.trim();
  const number = request.body.number?.trim();

  if (!name) {
    return next(new ValidationError("name must be present"));
  }

  if (!number) {
    return next(new ValidationError("number must be present"));
  }

  const newContact = new Contact({ name, number });

  newContact
    .save()
    .then((savedContact) => response.json(savedContact))
    .catch(next);
});

app.get("/api/persons/:id", (request, response, next) => {
  const { id } = request.params;
  const person = phonebook.find((person) => person.id === id);

  if (person) {
    response.json(person);
  } else {
    next(new NotFoundError("person not found"));
  }
});

app.put("/api/persons/:id", (request, response, next) => {
  Contact.findById(request.params.id)
    .then((contact) => {
      if (!contact) {
        return next(new NotFoundError("person not found"));
      }

      const number = request.body.number?.trim();

      if (!number) {
        return next(new ValidationError("number must be present"));
      }

      contact.number = number;

      return contact.save().then((updatedContact) => {
        response.json(updatedContact);
      });
    })
    .catch(next);
});

app.delete("/api/persons/:id", (request, response, next) => {
  Contact.findByIdAndDelete(request.params.id)
    .then(() => {
      response.status(204).send();
    })
    .catch(next);
});

app.use(unknownEndpoint);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}...`);
});

function errorHandler(error, _request, response, _next) {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    console.error("ERROR: malformed json");
    return response.status(400).json({ error: "malformed json" });
  }

  // Invalid ID format error
  if (error.name === "CastError" && error.kind === "ObjectId") {
    console.error(`ERROR: malformed id ${error.stringValue}`);
    return response.status(400).json({ error: "malformed id" });
  }

  // Resource validation errors
  if (error instanceof ValidationError || error instanceof NotFoundError) {
    return response.status(error.status).json({ error: error.message });
  }

  console.error("ERROR: HTTP 500: Internal Server Error");
  response.status(500).json({ error: "internal server error" });
}

function unknownEndpoint(_request, response) {
  response.status(404).json({ error: "unknown endpoint" });
}

class ValidationError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.status = statusCode;
  }
}

class NotFoundError extends Error {
  constructor(message = "resource not found") {
    super(message);
    this.status = 404;
  }
}
