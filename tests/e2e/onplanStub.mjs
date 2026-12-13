// A fake OnPlan for the end-to-end tests (story 55): fixed answers, no network. The link code and the event
// title choose the failure. Port 4012; playwright.config.ts points the dev server here.
import { createServer } from "node:http";

let nextId = Date.now() % 1_000_000_000; // ids must not repeat between runs: Spindle keeps them
const LINK_ERRORS = { REFUSED1: [422, "invalid_code"], LINKED01: [409, "already_linked"], TOOMANY1: [429, "rate_limited"] };

// Story 56 · what buyers read. Three fixed events, mirroring the seed's upcoming ones (globalSetup gives the seed
// rows the same ids, so Spindle knows their type), plus the ones the tests create. DELETE /created forgets those.
const day = (n) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
const fixed = (id, version, n, time, title, location, going) => ({
  id, url: `https://onplan.example/events/${id}`, title, date: day(n), start_time: time, location,
  going_count: going, record: { source: "spindle", ref: `20000000-0000-0000-0000-0000000000${version}` },
});
const FIXED = [
  fixed(990000001, "03", 8, "16:00", "Ziggy Stardust, 2012 Remaster: hear this copy", "Porto · Rua das Flores 12", 8),
  fixed(990000002, "03", 15, "18:30", "Ziggy Stardust: matrix and label up close", "Porto · Rua das Flores 12", 3),
  fixed(990000003, "63", 5, "19:00", "OK Computer, 2012 Reissue: hear this copy", "Lisboa · Rua do Norte 40", 6),
];
const created = new Map();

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
    if (req.method === "DELETE" && url.pathname === "/created") return created.clear(), send(204);
    if (req.headers["x-api-key"] !== "test-key") return fail(403, "forbidden");
    const body = raw ? JSON.parse(raw) : {};

    if (req.method === "POST" && url.pathname === "/account-links") {
      if (body.code === "NOANSWER") return; // never answers: Spindle gives up after 2 seconds
      if (LINK_ERRORS[body.code]) return fail(...LINK_ERRORS[body.code]);
      return send(200, { onplan_user: { id: 3, username: "sofia.sa" } });
    }
    if (req.method === "GET" && url.pathname === "/events") {
      const ref = url.searchParams.get("record")?.replace(/^spindle:/, "");
      const all = [...FIXED, ...created.values()];
      return send(200, { data: ref ? all.filter((e) => e.record?.ref === ref) : all });
    }
    if (req.method === "POST" && url.pathname === "/events") {
      if (body.title.includes("[500]")) return fail(500, "server_error");
      const id = ++nextId;
      const event = { ...body, id, url: `https://onplan.example/events/${id}`, going_count: 1 };
      created.set(String(id), event);
      return send(201, event);
    }
    if (req.method === "DELETE") return created.delete(url.pathname.split("/").pop()), send(204);
    return fail(404, "not_found");
  });
}).listen(4012);
