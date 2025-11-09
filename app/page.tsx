"use client";
import { useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState<string[]>([]);
  const [task, setTask] = useState<string>("");

  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  const removeTodo = (ind: number) => {
    const newTodos = todos.filter((el, index) => index !== ind);
    setTodos(newTodos);
  };

  console.log("todos", todos);

  return (
    <main>
      <div className="p-10 flex flex-col text-center w-full">
        <input
          className="border-2 border-gray-300 rounded-md p-2"
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <br />
        <button onClick={addTodo}>Add</button>
      </div>
      <div>
        <ul>
          {todos.map((todo, index) => (
            <div key={index} className="flex gap-2 px-10 py-1">
              <li>{todo}</li>
              <button
                type="button"
                onClick={() => removeTodo(index)}
                className="border rounded-sm p-0.5"
              >
                Delete
              </button>
            </div>
          ))}
        </ul>
      </div>
    </main>
  );
}
