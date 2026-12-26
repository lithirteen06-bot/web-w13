import { describe, expect, it } from "vitest";
import { addTodo, toggleTodo, type Todo } from "../src/todo";

const buy: Todo = { id: 1, text: "买菜", done: false };

describe("addTodo", () => {
  it("空列表添加一条，记下编号、文字和未完成", () => {
    const result = addTodo([], "买菜", 1);
    expect(result.error).toBe("");
    expect(result.todos).toEqual([{ id: 1, text: "买菜", done: false }]);
  });

  it("在已有条目后面追加，并且不改原数组", () => {
    const before: Todo[] = [buy];
    const result = addTodo(before, "  写周记  ", 2);
    expect(result.error).toBe("");
    expect(result.todos).toEqual([buy, { id: 2, text: "写周记", done: false }]);
    expect(before).toEqual([buy]);
  });

  it("空字符串和纯空格都拒绝，列表保持原样", () => {
    const before: Todo[] = [buy];
    expect(addTodo(before, "", 2)).toEqual({
      todos: [buy],
      error: "请输入待办内容",
    });
    expect(addTodo(before, "   ", 3)).toEqual({
      todos: [buy],
      error: "请输入待办内容",
    });
    expect(before).toEqual([buy]);
  });
});

describe("toggleTodo", () => {
  it("未完成切成完成，旁边那条不动", () => {
    const other: Todo = { id: 2, text: "写周记", done: false };
    const next = toggleTodo([buy, other], 1);
    expect(next).toEqual([
      { id: 1, text: "买菜", done: true },
      { id: 2, text: "写周记", done: false },
    ]);
  });

  it("已完成再切一次变回未完成", () => {
    const next = toggleTodo([{ id: 1, text: "买菜", done: true }], 1);
    expect(next).toEqual([{ id: 1, text: "买菜", done: false }]);
  });

  it("编号不存在时不改任何条目，也不抛错", () => {
    const before: Todo[] = [buy];
    const next = toggleTodo(before, 99);
    expect(next).toEqual([buy]);
    expect(before[0]?.done).toBe(false);
  });
});
