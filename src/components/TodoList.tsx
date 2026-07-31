import { CheckCircle2, Circle } from "lucide-react";
import type { Todo } from "../types";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
}

export function TodoList({ todos, onToggle }: TodoListProps) {
  if (todos.length === 0) {
    return <p className="empty-state">No todos match this view.</p>;
  }

  return (
    <ul className="todo-list" aria-label="Todos">
      {todos.map((todo) => (
        <li className={todo.completed ? "todo-item completed" : "todo-item"} key={todo.id}>
          <button
            className="icon-button"
            onClick={() => onToggle(todo.id)}
            aria-label={todo.completed ? `Mark ${todo.title} active` : `Mark ${todo.title} complete`}
          >
            {todo.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
          </button>
          <div>
            <strong>{todo.title}</strong>
            <span>
              {todo.priority} priority · Due {todo.dueDate}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

