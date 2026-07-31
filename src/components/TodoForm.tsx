import { Plus } from "lucide-react";
import { useState } from "react";
import type { Priority, Todo } from "../types";
import { createTodo } from "../lib/todos";

interface TodoFormProps {
  onAdd: (todo: Todo) => void;
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("2026-08-07");
  const [priority, setPriority] = useState<Priority>("Medium");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      return;
    }
    onAdd(createTodo(title, dueDate, priority));
    setTitle("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} aria-label="Add todo">
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Add a task"
        aria-label="Todo title"
      />
      <select
        value={priority}
        onChange={(event) => setPriority(event.target.value as Priority)}
        aria-label="Priority"
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <input
        type="date"
        value={dueDate}
        onChange={(event) => setDueDate(event.target.value)}
        aria-label="Due date"
      />
      <button type="submit">
        <Plus size={16} aria-hidden="true" />
        Add
      </button>
    </form>
  );
}

