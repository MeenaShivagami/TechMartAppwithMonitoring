const express = require("express");
const client = require("prom-client");

const app = express();
app.use(express.json());

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequests = new client.Counter({
  name: "http_requests_total_cart",
  help: "Cart requests",
  labelNames: ["method", "route"]
});

register.registerMetric(httpRequests);

app.use((req, res, next) => {
  httpRequests.labels(req.method, req.path).inc();
  next();
});

let cart = [];

app.post("/cart", (req, res) => {
  cart.push(req.body);
  res.json(cart);
});

app.get("/cart", (req, res) => {
  res.json(cart);
});

app.get("/metrics", async (req, res) => {
  res.setHeader("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.listen(3002, () => {
  console.log("Cart service running on 3002");
});