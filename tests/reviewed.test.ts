import { describe, expect, it } from "vitest";
import {
  addTodo,
  parseDatasetId,
  parseStoredState,
  toggleTodo,
  type Todo,
} from "../src/todo";

const buy: Todo = { id: 1, text: "买菜", done: false };
const note: Todo = { id: 2, text: "写周记", done: false };

describe("补上初稿没钉住的 addTodo / toggleTodo", () => {
  it("添加后文字、编号、完成状态都要等于预期，不能只看长度", () => {
    expect(addTodo([], "  买菜  ", 1)).toEqual({
      todos: [{ id: 1, text: "买菜", done: false }],
      error: "",
    });
  });

  it("纯空格被拒绝时，返回的列表是空的，提示文字也要一致", () => {
    expect(addTodo([], "   ", 1)).toEqual({
      todos: [],
      error: "请输入待办内容",
    });
  });

  it("0、小数、NaN 都不能当编号", () => {
    expect(addTodo([], "买菜", 0).error).toBe("编号无效");
    expect(addTodo([], "买菜", 1.5).error).toBe("编号无效");
    expect(addTodo([], "买菜", Number.NaN).todos).toEqual([]);
  });

  it("重复编号不追加第二条", () => {
    const result = addTodo([buy], "另一条", 1);
    expect(result.error).toBe("编号重复");
    expect(result.todos).toEqual([buy]);
  });

  it("切换会翻转 done，未点到的那条对象保持原样", () => {
    const next = toggleTodo([buy, note], 1);
    expect(next[0]).toEqual({ id: 1, text: "买菜", done: true });
    expect(next[1]).toBe(note);
    expect(buy.done).toBe(false);
  });

  it("已完成切回未完成", () => {
    const done: Todo = { id: 1, text: "买菜", done: true };
    expect(toggleTodo([done], 1)).toEqual([
      { id: 1, text: "买菜", done: false },
    ]);
  });
});

describe("dataset.id 和本地脏数据", () => {
  it("只接受正整数字符串，空、小数、带字母都是 null", () => {
    expect(parseDatasetId("12")).toBe(12);
    expect(parseDatasetId(undefined)).toBeNull();
    expect(parseDatasetId(null)).toBeNull();
    expect(parseDatasetId("")).toBeNull();
    expect(parseDatasetId("  ")).toBeNull();
    expect(parseDatasetId("12abc")).toBeNull();
    expect(parseDatasetId("1.5")).toBeNull();
    expect(parseDatasetId("0")).toBeNull();
    expect(parseDatasetId("-3")).toBeNull();
  });

  it("null、坏 JSON 形态、缺字段、重复 id、字符串 id 都会被清掉", () => {
    expect(parseStoredState(null)).toEqual({ todos: [], filter: "all" });
    expect(parseStoredState("[]")).toEqual({ todos: [], filter: "all" });
    expect(
      parseStoredState({
        todos: [
          { id: "3", text: "  写周记  ", done: false },
          { id: "3", text: "重复", done: true },
          { id: 0, text: "零", done: false },
          null,
          { id: 4, text: "   ", done: false },
          { id: 5, text: 12, done: true },
          { id: 6, text: "交作业", done: "false" },
          { id: 7, text: "<img src=x onerror=alert(1)>", done: true },
        ],
        filter: "nope",
      }),
    ).toEqual({
      todos: [
        { id: 3, text: "写周记", done: false },
        { id: 6, text: "交作业", done: false },
        { id: 7, text: "<img src=x onerror=alert(1)>", done: true },
      ],
      filter: "all",
    });
  });
});
