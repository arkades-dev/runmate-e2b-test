const express = require("express");
const { createStore } = require("./store");

// createApp wires routes to a store. Passing the store in keeps it testable
// (each test gets a fresh store).
function createApp(store = createStore()) {
  const app = express();
  app.use(express.json());

  app.get("/todos", (req, res) => {
    res.json(store.list());
  });

  app.post("/todos", (req, res) => {
    const title = ((req.body && req.body.title) || "").trim();
    if (!title) return res.status(400).json({ error: "title required" });
    res.status(201).json(store.add(title));
  });

  return app;
}

module.exports = { createApp };
