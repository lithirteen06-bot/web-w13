import { useEffect, useRef, useState } from "react";
import { loadTodos, saveTodos } from "../storage";
import { useTheme } from "../theme";
import {
  addTodo,
  clearCompleted,
  countActive,
  deleteTodo,
  toggleTodo,
  updateTodoText,
  visibleTodos,
  type FilterName,
  type Todo,
} from "../todo";
import { TodoForm } from "../components/TodoForm";
import { TodoList } from "../components/TodoList";

export function TodoPage() {
  const { theme } = useTheme();
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [text, setText] = useState("");
  const [hint, setHint] = useState("");
  const [filter, setFilter] = useState<FilterName>("all");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const seq = useRef(Date.now());

  useEffect(() => {
    saveTodos(todos);
    console.log("todos", todos);
  }, [todos]);

  function nextId(): number {
    seq.current += 1;
    return seq.current;
  }

  function handleAdd(): void {
    if (!text.trim()) {
      setHint("请输入待办内容");
      return;
    }
    const result = addTodo(todos, text, nextId());
    if (result.error) {
      setHint(result.error);
      return;
    }
    setTodos(result.todos);
    setText("");
    setHint("");
  }

  function handleToggle(id: number): void {
    setTodos(toggleTodo(todos, id));
  }

  function handleDelete(id: number): void {
    setTodos(deleteTodo(todos, id));
    if (editingId === id) {
      setEditingId(null);
      setDraft("");
    }
  }

  function handleStartEdit(id: number): void {
    const current = todos.find((item) => item.id === id);
    if (current == null) {
      return;
    }
    setEditingId(id);
    setDraft(current.text);
    setHint("");
  }

  function handleSave(id: number): void {
    const result = updateTodoText(todos, id, draft);
    if (result.error) {
      setHint(result.error);
      return;
    }
    setTodos(result.todos);
    setEditingId(null);
    setDraft("");
    setHint("");
  }

  function handleCancel(): void {
    setEditingId(null);
    setDraft("");
    setHint("");
  }

  function handleClear(): void {
    const next = clearCompleted(todos);
    setTodos(next);
    if (editingId != null && !next.some((item) => item.id === editingId)) {
      setEditingId(null);
      setDraft("");
    }
  }

  const shown = visibleTodos(todos, filter);
  const emptyText =
    todos.length === 0 ? "还没有待办" : "这一筛选下没有待办";

  return (
    <>
      <div className="title-row">
        <div>
          <h1>待办清单</h1>
          <p className="sub">V4.0 RC · 刷新后仍从 localStorage 恢复 · 当前 {theme}</p>
        </div>
      </div>
      <TodoForm
        text={text}
        hint={hint}
        onTextChange={setText}
        onSubmit={handleAdd}
      />
      <div className="toolbar">
        <div className="filters" role="group" aria-label="筛选">
          {(
            [
              ["all", "全部"],
              ["active", "未完成"],
              ["completed", "已完成"],
            ] as const
          ).map(([name, label]) => (
            <button
              key={name}
              type="button"
              className={filter === name ? "text-btn is-active" : "text-btn"}
              onClick={() => {
                setFilter(name);
                setEditingId(null);
                setDraft("");
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <button type="button" className="text-btn" onClick={handleClear}>
          清除已完成
        </button>
      </div>
      <p className="count">
        未完成 {countActive(todos)} 条，共 {todos.length} 条
      </p>
      <TodoList
        todos={shown}
        editingId={editingId}
        draft={draft}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onStartEdit={handleStartEdit}
        onDraftChange={setDraft}
        onSave={handleSave}
        onCancel={handleCancel}
      />
      {shown.length === 0 ? <p className="empty">{emptyText}</p> : null}
      <p className="log-title">当前 State（控制台同步打印 todos）</p>
      <pre className="log">{JSON.stringify(todos, null, 2)}</pre>
    </>
  );
}
