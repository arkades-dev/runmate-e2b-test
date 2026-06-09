const { test } = require("node:test");
const assert = require("node:assert");
const { createStore } = require("../src/store");

test("add returns a todo with an id and done=false", () => {
  const s = createStore();
  const t = s.add("write tests");
  assert.equal(t.title, "write tests");
  assert.equal(t.done, false);
  assert.ok(t.id > 0);
});

test("list returns all added todos", () => {
  const s = createStore();
  s.add("a");
  s.add("b");
  assert.equal(s.list().length, 2);
});

test("get finds a todo by id, null when missing", () => {
  const s = createStore();
  const t = s.add("find me");
  assert.deepEqual(s.get(t.id), t);
  assert.equal(s.get(999), null);
});

test("complete marks a todo as done and returns it, null when missing", () => {
  const s = createStore();
  const t = s.add("complete me");
  assert.equal(t.done, false);
  const completed = s.complete(t.id);
  assert.equal(completed.done, true);
  assert.equal(completed.id, t.id);
  assert.equal(s.get(t.id).done, true);
  assert.equal(s.complete(999), null);
});
