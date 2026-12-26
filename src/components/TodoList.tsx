import type { Todo } from "../todo";
import { TodoItem, type TodoItemProps } from "./TodoItem";

export interface TodoListProps {
  todos: readonly Todo[];
  editingId: number | null;
  draft: string;
  onToggle: TodoItemProps["onToggle"];
  onDelete: TodoItemProps["onDelete"];
  onStartEdit: TodoItemProps["onStartEdit"];
  onDraftChange: TodoItemProps["onDraftChange"];
  onSave: TodoItemProps["onSave"];
  onCancel: TodoItemProps["onCancel"];
}

export function TodoList({
  todos,
  editingId,
  draft,
  onToggle,
  onDelete,
  onStartEdit,
  onDraftChange,
  onSave,
  onCancel,
}: TodoListProps) {
  if (todos.length === 0) {
    return null;
  }
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          editing={todo.id === editingId}
          draft={draft}
          onToggle={onToggle}
          onDelete={onDelete}
          onStartEdit={onStartEdit}
          onDraftChange={onDraftChange}
          onSave={onSave}
          onCancel={onCancel}
        />
      ))}
    </ul>
  );
}
