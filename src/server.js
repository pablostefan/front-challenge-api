const express = require("express");
const cors = require("cors");
const { categories, categoriesInvalid } = require("./data");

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

function responseForScenario(scenario) {
  switch (scenario) {
    case "empty":
      return { status: 200, body: { data: [], meta: buildMeta() } };
    case "invalid":
      return { status: 200, body: { data: categoriesInvalid, meta: buildMeta() } };
    case "error":
      return {
        status: 500,
        body: {
          error: "INTERNAL_ERROR",
          message: "Erro interno simulado para o desafio",
          meta: buildMeta()
        }
      };
    case "slow":
      return { status: 200, body: { data: categories, meta: buildMeta() }, delayMs: 2000 };
    case "normal":
    default:
      return { status: 200, body: { data: categories, meta: buildMeta() } };
  }
}

app.get("/", (_req, res) => {
  res.json({
    service: "front-challenge-api",
    status: "ok",
    endpoints: [
      "/api/categories?scenario=normal",
      "/api/categories?scenario=empty",
      "/api/categories?scenario=invalid",
      "/api/categories?scenario=error",
      "/api/categories?scenario=slow"
    ]
  });
});

app.get("/api/categories", (req, res) => {
  const scenario = (req.query.scenario || "normal").toString().toLowerCase();
  const result = responseForScenario(scenario);

  if (result.delayMs) {
    setTimeout(() => {
      res.status(result.status).json(result.body);
    }, result.delayMs);
    return;
  }

  res.status(result.status).json(result.body);
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API running on http://localhost:${PORT}`);
});
