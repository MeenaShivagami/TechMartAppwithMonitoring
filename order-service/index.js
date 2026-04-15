const express = require("express");
const client = require("prom-client");

const app = express();
app.use(express.json());

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequests = new client.Counter({
  name: "http_requests_total_order",
  help: "Order requests",
  labelNames: ["method", "route"]
});

register.registerMetric(httpRequests);

app.use((req, res, next) => {
  httpRequests.labels(req.method, req.path).inc();
  next();
});

let orders = [];

app.post("/order", (req, res) => {
  orders.push(req.body);
  res.json({ message: "Order placed", orders });
});

app.get("/order", (req, res) => {
  res.json(orders);
});

app.get("/metrics", async (req, res) => {
  res.setHeader("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.listen(3003, () => {
  console.log("Order service running on 3003");
});