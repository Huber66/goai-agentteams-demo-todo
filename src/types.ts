export type Priority = "Low" | "Medium" | "High";

export interface Todo {
  id: string;
  title: string;
  priority: Priority;
  dueDate: string;
  completed: boolean;
}

export type TodoFilter = "all" | "active" | "completed";

