import { createServer } from "node:http";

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

const app = createServer((request, response) => {
  const { method, url, headers } = request;
  const { pathname } = new URL(url, `http://${headers.host}`);

  if (pathname === "/") {
    sendJSONResponse(response, 200, {
      message: "Welcome to Phonebook REST API server.",
    });

    return;
  }

  if (pathname === "/info" && method === "GET") {
    const phonebookSize = phonebook.length;
    const personsWord = phonebookSize === 1 ? "person" : "people";

    response.writeHead(200, { "Content-Type": "text/html" });
    response.end(`
      <p>Phonebook has info about ${phonebookSize} ${personsWord}.</p>
      <p>${new Date()}</p>
      `);

    return;
  }

  if (pathname === "/api/persons" && method === "GET") {
    sendJSONResponse(response, 200, phonebook);

    return;
  }

  // `/api/persons/:id` route
  {
    const PERSON_ROUTE_REGEX = /^\/api\/persons\/(?<id>\d+)$/;
    const match = PERSON_ROUTE_REGEX.exec(pathname);

    if (match) {
      const { id } = match.groups;

      if (method === "GET") {
        const person = phonebook.find((person) => person.id === id);

        if (person) {
          sendJSONResponse(response, 200, person);
        } else {
          sendJSONResponse(response, 404, { error: "person not found" });
        }

        return;
      }

      if (method === "DELETE") {
        const personIndex = phonebook.findIndex((person) => person.id === id);

        if (personIndex !== -1) {
          phonebook.splice(personIndex, 1);
        }

        response.writeHead(204);
        response.end();

        return;
      }
    }
  }

  response.writeHead(404);
  response.end();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}...`);
});

function sendJSONResponse(response, statusCode, body) {
  response.writeHead(statusCode, { "Content-Type": "application/json" });
  response.end(JSON.stringify(body));
}
