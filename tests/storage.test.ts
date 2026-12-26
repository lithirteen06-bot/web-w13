import { beforeEach, describe, expect, it, vi } from "vitest";
import { loadTodos, TODOS_KEY } from "../src/storage";

const memory = new Map<string, string>();

beforeEach(() => {
  memory.clear();
  vi.stubGlobal("localStorage", {
    getItem(key: string) {
      return memory.has(key) ? memory.get(key)! : null;
    },
    setItem(key: string, value: string) {
      memory.set(key, value);
    },
    removeItem(key: string) {
      memory.delete(key);
    },
    clear() {
      memory.clear();
    },
  });
});

describe("loadTodos", () => {
  it("没有记录时返回空数组", () => {
    expect(loadTodos()).toEqual([]);
  });

  it("读到合法数组，并把 completed 转成 done", () => {
    memory.set(
      TODOS_KEY,
      JSON.stringify([{ id: 1, text: "测试任务", completed: false }]),
    );
    expect(loadTodos()).toEqual([{ id: 1, text: "测试任务", done: false }]);
  });

  it("非法 JSON 和非数组都当成空列表", () => {
    memory.set(TODOS_KEY, "{");
    expect(loadTodos()).toEqual([]);
    memory.set(TODOS_KEY, JSON.stringify({ todos: [] }));
    expect(loadTodos()).toEqual([]);
  });
});
