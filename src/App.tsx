import { Download, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import {
  exportTodosToCsv,
  filterTodos,
  getTodoStats,
  initialTodos,
  toggleTodo
} from "./lib/todos";
import type { Todo, TodoFilter } from "./types";

const filters: TodoFilter[] = ["all", "active", "completed"];

export function App() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [filter, setFilter] = useState<TodoFilter>("all");
  const [query, setQuery] = useState("");

  const visibleTodos = useMemo(() => filterTodos(todos, filter, query), [todos, filter, query]);
  const stats = getTodoStats(todos);

  function handleExportCsv() {
    const blob = new Blob([exportTodosToCsv(todos)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "todos.csv";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="app-shell">
      <section className="workspace-panel" aria-labelledby="app-title">
        <header className="app-header">
          <div>
            <p className="eyebrow">AgentTeams Demo Repo</p>
            <h1 id="app-title">Todo Delivery Board</h1>
          </div>
          <div className="stats" aria-label="Todo stats">
            <span>{stats.total} total</span>
            <span>{stats.active} active</span>
            <span>{stats.completed} done</span>
          </div>
        </header>

        <TodoForm onAdd={(todo) => setTodos((current) => [todo, ...current])} />

        <div className="toolbar">
          <label className="search-box">
            <Search size={16} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search todos"
              aria-label="Search todos"
            />
          </label>
          <div className="filter-tabs" aria-label="Todo filter">
            {filters.map((item) => (
              <button
                key={item}
                className={item === filter ? "active" : ""}
                onClick={() => setFilter(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          <button className="export-button" type="button" onClick={handleExportCsv}>
            <Download size={16} aria-hidden="true" />
            Export CSV
          </button>
        </div>

        <TodoList
          todos={visibleTodos}
          onToggle={(id) => setTodos((current) => toggleTodo(current, id))}
        />
      </section>
    </main>
  );
}

