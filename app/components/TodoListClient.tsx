"use client";

import { useState, useCallback } from "react";

export type Todo = {
  id: string;
  text: string;
  done: boolean;
};

function newId(): string {
  return Math.random().toString(36).slice(2, 11);
}

export default function TodoListClient() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  const add = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const text = input.trim();
      if (!text) return;
      setTodos((prev) => [...prev, { id: newId(), text, done: false }]);
      setInput("");
    },
    [input],
  );

  const toggle = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <>
      <form onSubmit={add}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Новая задача..."
          aria-label="Текст задачи"
        />
        <button type="submit">Добавить</button>
      </form>
      {todos.length === 0 ? (
        <p className="empty">Пока нет задач. Добавьте первую.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.done ? "done" : ""}`}
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggle(todo.id)}
                aria-label={`Отметить «${todo.text}»`}
              />
              <span className="todo-text">{todo.text}</span>
              <button
                type="button"
                className="delete"
                onClick={() => remove(todo.id)}
                aria-label={`Удалить «${todo.text}»`}
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
