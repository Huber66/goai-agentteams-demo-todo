# Demo Bug: Case-Sensitive Search

## Bug

Searching for `design` does not match a todo titled `Design review`.

## Expected Behavior

Search should be case-insensitive.

## Acceptance Criteria

- `design`, `Design`, and `DESIGN` all match `Design review`.
- Add a regression test for search behavior.
- `npm test` and `npm run build` must pass.

