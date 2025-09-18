"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const starterTasks = [
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Build Todo App", completed: false },
    { id: 3, text: "Deploy to Vercel", completed: false },
  ];

  const [mounted, setMounted] = useState(false);
  const [tasks, setTasks] = useState(starterTasks);
  const [input, setInput] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) setTasks(JSON.parse(savedTasks));

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, mounted]);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const addTask = () => {
    const text = input.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: Date.now(), text, completed: false }]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Todo App</h1>
          <button
            onClick={toggleTheme}
            className="rounded-lg px-3 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 transition"
            title="Toggle theme"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </header>

        <div className="flex mb-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a new task..."
            className="flex-1 px-3 py-2 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600"
            type="text"
          />
          <button
            onClick={addTask}
            className="px-4 py-2 rounded-r-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between gap-3 bg-gray-50 dark:bg-gray-700 rounded-lg px-3 py-2"
            >
              <button onClick={() => toggleTask(task.id)} className="text-left flex-1">
                <span className={task.completed ? "line-through text-gray-500" : ""}>
                  {task.text}
                </span>
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500 hover:text-red-600 font-bold"
                title="Delete task"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          {remaining} task{remaining !== 1 ? "s" : ""} left
        </p>
      </div>
    </div>
  );
}
