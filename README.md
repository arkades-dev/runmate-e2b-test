# runmate-e2b-test

A throwaway public repo to validate Runmate's hosted E2B sandbox loop.

Submit a task against this repo's URL in the dashboard, e.g.:

> Add a `goodbye(name)` function to app.py that returns "Goodbye, <name>!",
> and print it alongside the greeting in `__main__`.

Expected: Runmate clones this inside an E2B sandbox, the agent edits `app.py`,
`python3 -m py_compile app.py` passes, and a diff comes back for review.
