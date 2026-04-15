const express = require("express");
const client = require("prom-client");

const app = express();
app.use(express.json());

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequests = new client.Counter({
  name: "http_requests_total",
  help: "Total requests",
  labelNames: ["method", "route"]
});

register.registerMetric(httpRequests);

app.use((req, res, next) => {
  httpRequests.labels(req.method, req.path).inc();
  next();
});

const products = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Phone", price: 500 }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/metrics", async (req, res) => {
  res.setHeader("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.listen(3001, () => {
  console.log("Product service running on 3001");
});