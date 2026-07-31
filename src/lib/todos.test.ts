import { describe, expect, it } from "vitest";
import { filterTodos, getTodoStats, toggleTodo } from "./todos";
import type { Todo } from "../types";

const todos: Todo[] = [
  {
    id: "1",
    title: "Design review",
    priority: "High",
    dueDate: "2026-08-03",
    completed: false
  },
  {
    id: "2",
    title: "Write release notes",
    priority: "Medium",
    dueDate: "2026-08-05",
    completed: true
  }
];

describe("todo utilities", () => {
  it("toggles a todo completion state", () => {
    const result = toggleTodo(todos, "1");

    expect(result[0].completed).toBe(true);
    expect(result[1].completed).toBe(true);
  });

  it("filters by status", () => {
    expect(filterTodos(todos, "active", "")).toHaveLength(1);
    expect(filterTodos(todos, "completed", "")).toHaveLength(1);
    expect(filterTodos(todos, "all", "")).toHaveLength(2);
  });

  it("searches todos by title", () => {
    expect(filterTodos(todos, "all", "Design")).toHaveLength(1);
    expect(filterTodos(todos, "all", "design")).toHaveLength(0);
  });

  it("summarizes todo stats", () => {
    expect(getTodoStats(todos)).toEqual({
      total: 2,
      active: 1,
      completed: 1
    });
  });
});

