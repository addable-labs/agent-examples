import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { openDatabase } from "./db.js";
import { addUser } from "./users.js";

const pages = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/signup-form.js": ["signup-form.js", "text/javascript; charset=utf-8"],
};

export function createApp(db) {
  return createServer(async (request, response) => {
    if (request.method === "POST" && request.url === "/sign-up") {
      let body = "";
      for await (const chunk of request) body += chunk;
      let user;
      try {
        user = JSON.parse(body);
      } catch {
        return send(response, 400, { errors: { form: "The form could not be read." } });
      }
      const result = addUser(db, user ?? {});
      return send(response, result.errors ? 400 : 201, result);
    }

    const page = request.method === "GET" && pages[request.url];
    if (!page) return send(response, 404, { errors: { form: "Not found." } });
    response.writeHead(200, { "content-type": page[1] });
    response.end(await readFile(new URL(`../web/${page[0]}`, import.meta.url)));
  });
}

function send(response, status, data) {
  response.writeHead(status, { "content-type": "application/json" });
  response.end(JSON.stringify(data));
}

if (import.meta.main) {
  const port = Number(process.env.PORT ?? 3000);
  createApp(openDatabase(process.env.DATABASE ?? "app.db")).listen(port, "127.0.0.1", () => {
    console.log(`Open http://localhost:${port}`);
  });
}
