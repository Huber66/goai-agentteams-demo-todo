import type { Todo, TodoFilter } from "../types";

export const initialTodos: Todo[] = [
  {
    id: "todo-1",
    title: "Design review",
    priority: "High",
    dueDate: "2026-08-03",
    completed: false
  },
  {
    id: "todo-2",
    title: "Write release notes",
    priority: "Medium",
    dueDate: "2026-08-05",
    completed: false
  },
  {
    id: "todo-3",
    title: "Archive old QA report",
    priority: "Low",
    dueDate: "2026-08-09",
    completed: true
  }
];

export function createTodo(title: string, dueDate: string, priority: Todo["priority"]): Todo {
  return {
    id: `todo-${Date.now()}`,
    title: title.trim(),
    priority,
    dueDate,
    completed: false
  };
}

export function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
}

export function filterTodos(todos: Todo[], filter: TodoFilter, query: string): Todo[] {
  const searched = query.trim()
    ? todos.filter((todo) => todo.title.includes(query.trim()))
    : todos;

  if (filter === "active") {
    return searched.filter((todo) => !todo.completed);
  }
  if (filter === "completed") {
    return searched.filter((todo) => todo.completed);
  }
  return searched;
}

export function getTodoStats(todos: Todo[]) {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const active = total - completed;

  return { total, active, completed };
}

function csvCell(value: string): string {
  return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

export function exportTodosToCsv(todos: Todo[]): string {
  const rows = todos.map((todo) => [
    todo.title,
    todo.priority,
    todo.dueDate,
    todo.completed ? "Completed" : "Active"
  ]);

  return [
    ["Title", "Priority", "Due Date", "Status"],
    ...rows
  ]
    .map((row) => row.map(csvCell).join(","))
    .join("\n");
}

