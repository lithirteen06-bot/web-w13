import type { Todo } from "../todo";
import { useTheme } from "../theme";

export interface TodoItemProps {
  todo: Todo;
  editing: boolean;
  draft: string;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onStartEdit: (id: number) => void;
  onDraftChange: (value: string) => void;
  onSave: (id: number) => void;
  onCancel: () => void;
}

export function TodoItem({
  todo,
  editing,
  draft,
  onToggle,
  onDelete,
  onStartEdit,
  onDraftChange,
  onSave,
  onCancel,
}: TodoItemProps) {
  const { theme } = useTheme();
  const className = todo.done ? `item ${theme} done` : `item ${theme}`;
  return (
    <li className={className}>
      {editing ? (
        <input
          type="text"
          value={draft}
          aria-label="编辑待办"
          onChange={(event) => onDraftChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              onSave(todo.id);
            } else if (event.key === "Escape") {
              onCancel();
            }
          }}
        />
      ) : (
        <span>{todo.text}</span>
      )}
      {editing ? (
        <>
          <button type="button" onClick={() => onSave(todo.id)}>
            保存
          </button>
          <button type="button" className="text-btn" onClick={onCancel}>
            取消
          </button>
        </>
      ) : (
        <>
          <button type="button" onClick={() => onToggle(todo.id)}>
            {todo.done ? "取消完成" : "完成"}
          </button>
          <button
            type="button"
            className="text-btn"
            onClick={() => onStartEdit(todo.id)}
          >
            编辑
          </button>
        </>
      )}
      <button type="button" className="text-btn" onClick={() => onDelete(todo.id)}>
        删除
      </button>
    </li>
  );
}
