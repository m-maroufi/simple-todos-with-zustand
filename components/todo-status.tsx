"use client";
import { useTodoStore } from "@/lib/todo-store";
import { useEffect, useState } from "react";

const TodoStatus = () => {
  const getTodosStats = useTodoStore((state) => state.getTodosStats);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) return null; // یا یه skeleton لودینگ بذار

  const stats = getTodosStats();

  return (
    <div className="mb-4 text-center">
      <div className="inline-flex items-center gap-4 px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-600">
        <span>📋 Total: {stats.total}</span>
        <span>⏳ Active: {stats.active}</span>
        <span>✅ Completed: {stats.completed}</span>
      </div>
    </div>
  );
};

export default TodoStatus;
