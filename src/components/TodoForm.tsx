export interface TodoFormProps {
  text: string;
  hint: string;
  onTextChange: (value: string) => void;
  onSubmit: () => void;
}

export function TodoForm({ text, hint, onTextChange, onSubmit }: TodoFormProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="composer">
        <input
          type="text"
          value={text}
          placeholder="输入待办事项"
          aria-label="待办内容"
          onChange={(event) => onTextChange(event.target.value)}
        />
        <button type="submit">添加</button>
      </div>
      <p className="hint">{hint}</p>
    </form>
  );
}
