const express = require("express");
const { createStore } = require("./store");

// createApp wires routes to a store. Passing the store in keeps it testable
// (each test gets a fresh store).
function createApp(store = createStore()) {
  const app = express();
  app.use(express.json());

  app.get("/todos", (req, res) => {
    let todos = store.list();
    const status = req.query.status;
    if (status === "active") {
      todos = todos.filter((t) => !t.done);
    } else if (status === "completed") {
      todos = todos.filter((t) => t.done);
    }
    res.json(todos);
  });

  app.post("/todos", (req, res) => {
    const title = ((req.body && req.body.title) || "").trim();
    if (!title) return res.status(400).json({ error: "title required" });
    res.status(201).json(store.add(title));
  });

  app.post("/todos/:id/complete", (req, res) => {
    const id = parseInt(req.params.id, 10);
    const todo = store.complete(id);
    if (!todo) return res.status(404).json({ error: "not found" });
    res.json(todo);
  });

  return app;
}

module.exports = { createApp };
