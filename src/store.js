// In-memory todo store. Deliberately small — the interesting bits (complete,
// filtering) are what a Runmate task is asked to add.

function createStore() {
  let seq = 1;
  const todos = [];

  return {
    add(title) {
      const todo = { id: seq++, title, done: false };
      todos.push(todo);
      return todo;
    },

    list() {
      return todos.slice();
    },

    get(id) {
      return todos.find((t) => t.id === id) || null;
    },

    complete(id) {
      const todo = todos.find((t) => t.id === id);
      if (!todo) return null;
      todo.done = true;
      return todo;
    },
  };
}

module.exports = { createStore };
