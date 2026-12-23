// A slow fake OnPlan for joint case T23: GET /events answers, with a valid event, only after 5 seconds.
// If Spindle's 2-second limit did not work, the event would show and the test would fail.
// GET /calls tells the test how long Spindle waited before giving up on each call. Port 4013.
import { createServer } from "node:http";

const DELAY_MS = 5000;
const day = new Date(Date.now() + 8 * 86_400_000).toISOString().slice(0, 10);
const EVENT = {
  id: 990000001, url: "https://onplan.example/events/990000001", title: "T23 slow event", date: day, start_time: "16:00",
  location: "Porto", going_count: 1, record: { source: "spindle", ref: "20000000-0000-0000-0000-000000000003" },
};
const calls = [];

createServer((req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  };
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/calls") return send(200, calls);
  if (req.method !== "GET" || url.pathname !== "/events") return send(404, {});

  const started = Date.now();
  const call = { fakeKey: req.headers["x-api-key"] === "test-key", gaveUpAfterMs: null, answered: false };
  calls.push(call);
  const timer = setTimeout(() => {
    call.answered = true;
    send(200, { data: [EVENT] });
  }, DELAY_MS);
  res.on("close", () => {
    if (call.answered) return;
    clearTimeout(timer);
    call.gaveUpAfterMs = Date.now() - started;
  });
}).listen(4013);
