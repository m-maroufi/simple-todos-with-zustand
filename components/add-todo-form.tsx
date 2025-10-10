"use client";
import { useTodoStore } from "@/lib/todo-store";
import { useState } from "react";

function AddTodoForm() {
  const [input, setInput] = useState<string>("");
  const addTodo = useTodoStore((state) => state.addTodo);
  const handlerSubmit = () => {
    console.log(input);
    if (input.trim()) {
      addTodo(input);
      setInput("");
    }
  };
  return (
    <div className="flex mb-6 gap-2">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key == "Enter" && handlerSubmit()}
        type="text"
        className="flex-1 px-4 py-2 text-xl rounded-xl border bg-white dark:bg-gray-600/50"
      />
      <button
        onClick={() => handlerSubmit()}
        className="px-4 py-2 bg-blue-600 text-white rounded-xl"
      >
        ➕
      </button>
    </div>
  );
}

export default AddTodoForm;
