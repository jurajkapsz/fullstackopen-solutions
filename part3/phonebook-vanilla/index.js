import { createServer } from "node:http";
import { Contact } from "./models/contact.js";

const PORT = 3001;

const app = createServer(async (request, response) => {
  const { method, url, headers } = request;
  const { pathname } = new URL(url, `http://${headers.host}`);

  logger(request, response);

  if (pathname === "/" && method === "GET") {
    sendJSONResponse(response, 200, {
      message: "Welcome to Phonebook REST API server.",
    });

    return;
  }

  if (pathname === "/info" && method === "GET") {
    try {
      const countContacts = await Contact.countDocuments();
      const personsWord = countContacts === 1 ? "person" : "people";

      response.writeHead(200, { "Content-Type": "text/html" });
      response.end(`
        <p>Phonebook has info about ${countContacts} ${personsWord}.</p>
        <p>${new Date()}</p>
        `);
    } catch (error) {
      handleError(error, response);
    }

    return;
  }

  if (pathname === "/api/persons") {
    if (method === "GET") {
      try {
        const contacts = await Contact.find({});
        sendJSONResponse(response, 200, contacts);
      } catch (error) {
        handleError(error, response);
      }

      return;
    }

    if (method === "POST") {
      let data;

      try {
        data = await readJsonBody(request);
      } catch (error) {
        handleError(error, response);
        return;
      }

      const name = data?.name?.trim();
      const number = data?.number?.trim();

      try {
        const newContact = new Contact({ name, number });
        const savedContact = await newContact.save();

        sendJSONResponse(response, 201, savedContact);
      } catch (error) {
        handleError(error, response);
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
        try {
          const person = await Contact.findById(id);

          if (!person) throw new NotFoundError();

          sendJSONResponse(response, 200, person);
        } catch (error) {
          handleError(error, response);
        }

        return;
      }

      if (method === "PUT") {
        let contact;

        try {
          contact = await Contact.findById(id);
          if (!contact) throw new NotFoundError();
        } catch (error) {
          handleError(error, response);
          return;
        }

        try {
          const data = await readJsonBody(request);
          const number = data.number?.trim();

          contact.number = number;
          const updatedContact = await contact.save();

          sendJSONResponse(response, 200, updatedContact);
        } catch (error) {
          handleError(error, response);
        }

        return;
      }

      if (method === "DELETE") {
        try {
          await Contact.findByIdAndDelete(id);

          // Idempotent behavior
          response.writeHead(204);
          response.end();
        } catch (error) {
          handleError(error, response);
        }

        return;
      }
    }
  }

  sendJSONResponse(response, 404, { error: "unknown endpoint" });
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

function handleError(error, response) {
  // Invalid ID format error
  if (error.name === "CastError" && error.kind === "ObjectId") {
    console.error(`ERROR: malformed id ${error.stringValue}`);
    sendJSONResponse(response, 400, { error: "malformed id" });
    return;
  }

  // Validation error
  if (error.name === "ValidationError") {
    sendJSONResponse(response, 400, { error: error.message });
    return;
  }

  // Resource not found error
  if (error instanceof NotFoundError) {
    sendJSONResponse(response, 404, { error: error.message });
    return;
  }

  // Other errors
  sendJSONResponse(response, 500, { error: "internal server error" });
}

class NotFoundError extends Error {
  constructor(message = "resource not found") {
    super(message);
    this.status = 404;
  }
}
