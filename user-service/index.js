const express = require("express");
const client = require("prom-client");

const app = express();
app.use(express.json());

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequests = new client.Counter({
  name: "http_requests_total_user",
  help: "User requests",
  labelNames: ["method", "route"]
});

register.registerMetric(httpRequests);

app.use((req, res, next) => {
  httpRequests.labels(req.method, req.path).inc();
  next();
});

let users = [{ id: 1, name: "Alice" }];

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/metrics", async (req, res) => {
  res.setHeader("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.listen(3004, () => {
  console.log("User service running on 3004");
});