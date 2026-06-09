const { test } = require("node:test");
const assert = require("node:assert");
const request = require("supertest");
const { createApp } = require("../src/app");
const { createStore } = require("../src/store");

test("POST /todos/:id/complete marks todo as done", async () => {
  const store = createStore();
  const app = createApp(store);
  const todo = store.add("test todo");

  const res = await request(app)
    .post(`/todos/${todo.id}/complete`)
    .expect(200);

  assert.equal(res.body.done, true);
  assert.equal(res.body.id, todo.id);
  assert.equal(res.body.title, "test todo");
});

test("POST /todos/:id/complete returns 404 for missing todo", async () => {
  const store = createStore();
  const app = createApp(store);

  await request(app)
    .post("/todos/999/complete")
    .expect(404)
    .expect({ error: "not found" });
});

test("GET /todos?status=active returns only active todos", async () => {
  const store = createStore();
  const app = createApp(store);
  store.add("active todo");
  const completed = store.add("completed todo");
  store.complete(completed.id);

  const res = await request(app)
    .get("/todos?status=active")
    .expect(200);

  assert.equal(res.body.length, 1);
  assert.equal(res.body[0].title, "active todo");
  assert.equal(res.body[0].done, false);
});

test("GET /todos?status=completed returns only completed todos", async () => {
  const store = createStore();
  const app = createApp(store);
  store.add("active todo");
  const completed = store.add("completed todo");
  store.complete(completed.id);

  const res = await request(app)
    .get("/todos?status=completed")
    .expect(200);

  assert.equal(res.body.length, 1);
  assert.equal(res.body[0].title, "completed todo");
  assert.equal(res.body[0].done, true);
});

test("GET /todos without status returns all todos", async () => {
  const store = createStore();
  const app = createApp(store);
  store.add("active todo");
  const completed = store.add("completed todo");
  store.complete(completed.id);

  const res = await request(app)
    .get("/todos")
    .expect(200);

  assert.equal(res.body.length, 2);
});
