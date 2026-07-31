# Demo PRD: Todo CSV Export

## Requirement

Users need to export their todo list as a CSV file for sharing and reporting.

## Acceptance Criteria

- Add a visible export button in the main toolbar.
- Export all todos, not only the currently filtered list.
- CSV columns: `title`, `priority`, `dueDate`, `completed`.
- Escape commas, quotes, and newlines correctly.
- The generated filename should include `todos`.
- Add or update tests for the export formatter.
- `npm test` and `npm run build` must pass.

## Expected Agent Deliverable

- Code diff.
- Test output.
- Short implementation summary.
- Commit or pull request.

