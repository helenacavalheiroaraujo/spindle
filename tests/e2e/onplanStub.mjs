// A fake OnPlan for the end-to-end tests (story 55): fixed answers, no network. The link code and the event
// title choose the failure. Port 4012; playwright.config.ts points the dev server here.
import { createServer } from "node:http";

let nextId = Date.now() % 1_000_000_000; // ids must not repeat between runs: Spindle keeps them
const LINK_ERRORS = { REFUSED1: [422, "invalid_code"], LINKED01: [409, "already_linked"], TOOMANY1: [429, "rate_limited"] };

createServer((req, res) => {
  let raw = "";
  req.on("data", (c) => (raw += c));
  req.on("end", () => {
    const send = (status, body) => {
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(body ? JSON.stringify(body) : "");
    };
    const fail = (status, code) => send(status, { error: { code, message: code } });
    const url = new URL(req.url, "http://localhost");
    if (url.pathname === "/health") return send(200, {});
    if (req.headers["x-api-key"] !== "test-key") return fail(403, "forbidden");
    const body = raw ? JSON.parse(raw) : {};

    if (req.method === "POST" && url.pathname === "/account-links") {
      if (body.code === "NOANSWER") return; // never answers: Spindle gives up after 2 seconds
      if (LINK_ERRORS[body.code]) return fail(...LINK_ERRORS[body.code]);
      return send(200, { onplan_user: { id: 3, username: "sofia.sa" } });
    }
    if (req.method === "GET" && url.pathname === "/events") return send(200, { data: [] });
    if (req.method === "POST" && url.pathname === "/events") {
      if (body.title.includes("[500]")) return fail(500, "server_error");
      return send(201, { ...body, id: ++nextId });
    }
    if (req.method === "DELETE") return send(204);
    return fail(404, "not_found");
  });
}).listen(4012);
