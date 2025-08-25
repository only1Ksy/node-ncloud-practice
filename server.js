import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());

// CORS 설정
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

// Health
app.get("/health", (_, res) =>
  res.json({ ok: true, ts: new Date().toISOString() })
);

// Hello
app.get("/hello", (req, res) => {
  const name = req.query.name || "Banjjak";
  res.json({ message: `Hello, ${name}!` });
});

// 간단 CRUD (메모리 저장)
const DB = [];
app.get("/submissions", (_, res) => res.json(DB));
app.post("/submissions", (req, res) => {
  const { name, title, url } = req.body || {};
  if (!name || !title || !url)
    return res.status(400).json({ error: "name/title/url required" });
  const row = {
    id: DB.length + 1,
    name,
    title,
    url,
    createdAt: new Date().toISOString(),
  };
  DB.push(row);
  res.status(201).json({ status: "created", item: row, count: DB.length });
});

// Graceful shutdown (K8s SIGTERM)
const server = app.listen(process.env.PORT || 8000, () => {
  console.log("Server listening on", server.address().port);
});
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Closing server...");
  server.close(() => process.exit(0));
});
