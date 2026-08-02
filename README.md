# GOAI AgentTeams Demo Todo

A small React/Vite Todo app designed as a safe target repository for AgentTeams coding demos.

The app is intentionally compact so an agent can understand, modify, test, and package changes quickly.

## DevFlow Validation

This repo was updated by DevFlow real Codex validation.

## Demo Goals

- Accept a short product request.
- Modify a real repository.
- Run automated tests.
- Produce a diff, commit, and pull request.
- Optionally build and preview the app.

## Quick Start

```bash
npm install
npm run dev
```

## Validation

```bash
npm test
npm run build
```

## Suggested AgentTasks

Feature request:

```text
Add a CSV export button that downloads all todos with title, priority, due date, and status.
```

Bug fix:

```text
The search box is case-sensitive. Make search case-insensitive and add a regression test.
```

## Current Product Scope

- Create todos.
- Toggle completion.
- Filter by status.
- Search todos.
- View summary counts.

CSV export is intentionally not implemented in the initial version.

