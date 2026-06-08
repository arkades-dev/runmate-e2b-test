# runmate-e2b-test — todo API

A small Express todo API with a Node built-in test suite, used to validate
Runmate's hosted E2B sandbox loop with a *real* agentic task (multi-file edit,
`npm install`, a passing test run).

```
src/store.js   in-memory todo store (add / list / get)
src/app.js     express routes
src/server.js  entrypoint
test/          node:test suite
```

`npm install && npm test` → green baseline.

## Suggested task to hand to Runmate

> Add the ability to complete todos and filter by status:
> 1. In `src/store.js`, add `complete(id)` that sets `done=true` and returns the
>    updated todo (or `null` if not found).
> 2. In `src/app.js`, add `POST /todos/:id/complete` returning the completed
>    todo (404 if it doesn't exist).
> 3. Make `GET /todos` accept `?status=active|completed` to filter the list.
> 4. Add tests in `test/` covering the new store method and routes.
> Keep `npm test` green.
