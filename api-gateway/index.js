const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

app.get("/products", async (req, res) => {
  const r = await axios.get("http://localhost:3001/products");
  res.json(r.data);
});

app.get("/cart", async (req, res) => {
  const r = await axios.get("http://localhost:3002/cart");
  res.json(r.data);
});

app.get("/order", async (req, res) => {
  const r = await axios.get("http://localhost:3003/order");
  res.json(r.data);
});

app.get("/users", async (req, res) => {
  const r = await axios.get("http://localhost:3004/users");
  res.json(r.data);
});

app.listen(3000, () => {
  console.log("API Gateway running on 3000");
});