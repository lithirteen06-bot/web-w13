import { sanitizeTodos, type Todo } from "./todo";

export const TODOS_KEY = "todos";

function withDoneField(item: unknown): unknown {
  if (typeof item !== "object" || item === null || Array.isArray(item)) {
    return item;
  }
  const record = item as Record<string, unknown>;
  if (typeof record.done === "boolean") {
    return record;
  }
  if (typeof record.completed === "boolean") {
    return { ...record, done: record.completed };
  }
  return record;
}

export function loadTodos(): Todo[] {
  try {
    const saved = localStorage.getItem(TODOS_KEY);
    if (saved == null) {
      return [];
    }
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return sanitizeTodos(parsed.map(withDoneField));
  } catch {
    return [];
  }
}

export function saveTodos(todos: readonly Todo[]): void {
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
}
