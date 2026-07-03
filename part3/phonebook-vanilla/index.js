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

const app = createServer(async (request, response) => {
  const { method, url, headers } = request;
  const { pathname } = new URL(url, `http://${headers.host}`);

  logger(request, response);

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

  if (pathname === "/api/persons") {
    if (method === "GET") {
      sendJSONResponse(response, 200, phonebook);

      return;
    }

    if (method === "POST") {
      try {
        const data = await readJsonBody(request);

        const name = data.name?.trim();
        const number = data.number?.trim();

        if (!name) {
          sendJSONResponse(response, 400, {
            error: "name must be present",
          });

          return;
        }

        if (!number) {
          sendJSONResponse(response, 400, {
            error: "number must be present",
          });

          return;
        }

        const isDuplicateName = phonebook.some(
          (person) => person.name.toLowerCase() === data.name.toLowerCase(),
        );

        if (isDuplicateName) {
          sendJSONResponse(response, 400, {
            error: "name must be unique",
          });

          return;
        }

        const newPerson = {
          name,
          number,
          id:
            Math.random().toString(36).slice(2) +
            Math.random().toString(36).slice(2),
        };

        phonebook.push(newPerson);

        sendJSONResponse(response, 201, newPerson);
      } catch (error) {
        sendJSONResponse(response, error.status, { error: error.message });
      }
      return;
    }
  }

  // `/api/persons/:id` route
  {
    const PERSON_ROUTE_REGEX = /^\/api\/persons\/(?<id>[^/]+)$/;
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

      if (method === "PUT") {
        try {
          const data = await readJsonBody(request);

          const number = data.number?.trim();

          if (!number) {
            sendJSONResponse(response, 400, {
              error: "number must be present",
            });

            return;
          }

          const person = phonebook.find((person) => person.id === id);

          if (!person) {
            sendJSONResponse(response, 404, { error: "person not found" });
            return;
          }

          person.number = number;

          sendJSONResponse(response, 200, person);
          return;
        } catch (error) {
          sendJSONResponse(response, error.status || 500, {
            error: error.message,
          });
        }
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

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    const BODY_MAX_SIZE = 1024 * 10;
    let isAborted = false;
    let body = "";

    request.on("data", (chunk) => {
      if (isAborted) return;

      body += chunk.toString();

      if (body.length > BODY_MAX_SIZE) {
        isAborted = true;
        request.destroy();
        reject({ status: 413, message: "payload too large" });
      }
    });

    request.on("error", (error) => {
      if (isAborted) return;

      isAborted = true;

      console.error("Stream transfer error:", error);
      request.destroy();

      reject({ status: 400, message: "bad request stream" });
    });

    request.on("end", () => {
      if (isAborted) return;

      try {
        const jsonBody = JSON.parse(body);
        request.body = jsonBody;
        resolve(jsonBody);
      } catch {
        reject({ status: 400, message: "malformed json" });
      }
    });
  });
}

function sendJSONResponse(response, statusCode, body) {
  response.writeHead(statusCode, { "Content-Type": "application/json" });
  response.end(JSON.stringify(body));
}

function logger(request, response) {
  const start = Date.now();

  response.on("finish", () => {
    const duration = Date.now() - start;

    const payload = request.body
      ? JSON.stringify(request.body, function redactValues(key, value) {
          return key ? "[REDACTED]" : value;
        })
      : "";

    console.log(
      `${request.method} ${request.url} ${response.statusCode} ${duration}ms ${payload}`,
    );
  });
}
