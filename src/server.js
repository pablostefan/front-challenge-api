const express = require("express");
const cors = require("cors");
const { categories } = require("./data");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

function buildMeta() {
  return {
    requestId: Math.random().toString(36).slice(2, 10),
    generatedAt: new Date().toISOString()
  };
}

app.get("/", (_req, res) => {
  res.json({
    service: "front-challenge-api",
    status: "ok",
    endpoints: ["/api/categories"]
  });
});

app.get("/api/categories", (req, res) => {
  res.status(200).json({ data: categories, meta: buildMeta() });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API running on http://localhost:${PORT}`);
});
