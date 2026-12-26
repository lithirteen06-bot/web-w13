export interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export type FilterName = "all" | "active" | "completed";

export interface TodoResult {
  todos: Todo[];
  error: string;
}

export interface StoredState {
  todos: Todo[];
  filter: FilterName;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseDatasetId(raw: string | null | undefined): number | null {
  if (raw == null) {
    return null;
  }
  const text = raw.trim();
  if (!/^\d+$/.test(text)) {
    return null;
  }
  const id = Number(text);
  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

function coerceId(value: unknown): number | null {
  if (typeof value === "number") {
    if (!Number.isSafeInteger(value) || value <= 0) {
      return null;
    }
    return value;
  }
  if (typeof value === "string") {
    return parseDatasetId(value);
  }
  return null;
}

export function parseFilter(value: unknown): FilterName {
  if (value === "active" || value === "completed") {
    return value;
  }
  return "all";
}

export function sanitizeTodos(input: unknown): Todo[] {
  if (!Array.isArray(input)) {
    return [];
  }
  const seen = new Set<number>();
  const result: Todo[] = [];
  for (const item of input) {
    if (!isRecord(item)) {
      continue;
    }
    const id = coerceId(item.id);
    if (id == null || seen.has(id)) {
      continue;
    }
    if (typeof item.text !== "string") {
      continue;
    }
    const text = item.text.trim();
    if (!text) {
      continue;
    }
    seen.add(id);
    result.push({
      id,
      text,
      done: item.done === true,
    });
  }
  return result;
}

export function parseStoredState(raw: unknown): StoredState {
  if (Array.isArray(raw)) {
    return { todos: sanitizeTodos(raw), filter: "all" };
  }
  if (!isRecord(raw)) {
    return { todos: [], filter: "all" };
  }
  return {
    todos: sanitizeTodos(raw.todos),
    filter: parseFilter(raw.filter),
  };
}

export function addTodo(
  todos: readonly Todo[],
  rawText: string,
  id: number,
): TodoResult {
  const text = rawText.trim();
  if (!text) {
    return { todos: [...todos], error: "请输入待办内容" };
  }
  if (!Number.isInteger(id) || id <= 0) {
    return { todos: [...todos], error: "编号无效" };
  }
  if (todos.some((item) => item.id === id)) {
    return { todos: [...todos], error: "编号重复" };
  }
  return {
    todos: [...todos, { id, text, done: false }],
    error: "",
  };
}

export function toggleTodo(todos: readonly Todo[], id: number): Todo[] {
  return todos.map((item) => {
    if (item.id !== id) {
      return item;
    }
    return { ...item, done: !item.done };
  });
}

export function deleteTodo(todos: readonly Todo[], id: number): Todo[] {
  return todos.filter((item) => item.id !== id);
}

export function updateTodoText(
  todos: readonly Todo[],
  id: number,
  rawText: string,
): TodoResult {
  const text = rawText.trim();
  if (!text) {
    return { todos: [...todos], error: "请输入待办内容" };
  }
  let found = false;
  const next = todos.map((item) => {
    if (item.id !== id) {
      return item;
    }
    found = true;
    return { ...item, text };
  });
  if (!found) {
    return { todos: [...todos], error: "找不到这条待办" };
  }
  return { todos: next, error: "" };
}

export function visibleTodos(
  todos: readonly Todo[],
  filter: FilterName,
): Todo[] {
  if (filter === "active") {
    return todos.filter((item) => !item.done);
  }
  if (filter === "completed") {
    return todos.filter((item) => item.done);
  }
  return [...todos];
}

export function clearCompleted(todos: readonly Todo[]): Todo[] {
  return todos.filter((item) => !item.done);
}

export function countActive(todos: readonly Todo[]): number {
  return todos.filter((item) => !item.done).length;
}
