import React, { useEffect, useState } from "react";
import bgImage from "../assets/bg.jpg";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const Todo = () => {
  // -----------------------
  // 🧠 STATE MANAGEMENT
  // -----------------------
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [completed, setCompleted] = useState([]);

  // -----------------------
  // 📡 FETCH ALL TODOS
  // -----------------------
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await axios.get("http://localhost:2000/api/todos");
        const allTodos = res.data;

        const pending = allTodos.filter((t) => !t.done);
        const done = allTodos.filter((t) => t.done);

        setTodos(pending);
        setCompleted(done);
      } catch (err) {
        console.error("Error fetching todos:", err);
      }
    };

    fetchTodos();
  }, []);

  // -----------------------
  // ✨ ADD NEW TASK
  // -----------------------
  const addTask = async () => {
    if (task.trim() === "") return;
    try {
      const res = await axios.post("http://localhost:2000/api/todos", {
        text: task,
      });
      setTodos([...todos, res.data]);
      setTask("");
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  // -----------------------
  // ✅ MARK AS COMPLETED
  // -----------------------
  const completeTask = async (id) => {
    try {
      const todo = todos.find((t) => t._id === id);
      if (!todo) return;

      const res = await axios.put(`http://localhost:2000/api/todos/${id}`, {
        done: true,
      });

      setTodos(todos.filter((t) => t._id !== id));
      setCompleted([...completed, res.data]);
    } catch (err) {
      console.error("Error completing task:", err);
    }
  };

  // -----------------------
  // 🔄 RESTORE TASK
  // -----------------------
  const restoreTask = async (id) => {
    try {
      const todo = completed.find((t) => t._id === id);
      if (!todo) return;

      const res = await axios.put(`http://localhost:2000/api/todos/${id}`, {
        done: false,
      });

      setCompleted(completed.filter((t) => t._id !== id));
      setTodos([...todos, res.data]);
    } catch (err) {
      console.error("Error restoring task:", err);
    }
  };

  // -----------------------
  // ❌ DELETE TASK
  // -----------------------
  const deleteTask = async (id, section) => {
    try {
      await axios.delete(`http://localhost:2000/api/todos/${id}`);
      if (section === "todos") setTodos(todos.filter((t) => t._id !== id));
      if (section === "completed")
        setCompleted(completed.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  // -----------------------
  // 🖼️ UI WITH ANIMATIONS
  // -----------------------
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background */}
      <img
        src={bgImage}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Main */}
      <div className="relative z-10 flex flex-col items-center gap-16 px-6 w-full">
        {/* Title */}
        <motion.h1
          className="text-4xl md:text-8xl font-extrabold text-transparent bg-clip-text 
          bg-gradient-to-r from-blue-600 via-green-800 to-pink-500 drop-shadow-lg mt-6"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Daily Focus
        </motion.h1>

        {/* Add Task */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          <div className="p-[2px] rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Enter new task..."
              className="px-4 py-2 rounded-lg w-64 md:w-96 outline-none bg-white text-gray-800 
              focus:ring-2 focus:ring-blue-400 border-none"
            />
          </div>
          <motion.button
            onClick={addTask}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            className="text-white bg-gradient-to-r from-blue-500 to-purple-500
              focus:ring-4 focus:outline-none cursor-pointer
              focus:ring-blue-300 font-bold text-2xl w-12 h-12 flex items-center 
              justify-center rounded-full shadow-lg"
          >
            +
          </motion.button>
        </motion.div>

        {/* Task Sections */}
        <div className="grid md:grid-cols-2 gap-6 w-full max-w-6xl mt-4">
          {/* ---------------- TODOS ---------------- */}
          <motion.div
            className="bg-white/40 backdrop-blur-md rounded-2xl shadow-xl p-6 border border-white/30"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Tasks</h2>
            <motion.ul className="space-y-3" layout>
              <AnimatePresence>
                {todos.length === 0 && (
                  <motion.p
                    key="empty-todo"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gray-600"
                  >
                    No pending tasks ✨
                  </motion.p>
                )}
                {todos.map((t) => (
                  <motion.li
                    key={t._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -10 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.9)" }}
                    className="flex justify-between items-center bg-white/70 rounded-lg px-3 py-2 shadow-sm"
                  >
                    <span>{t.text || t.title}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => completeTask(t._id)}
                        className="text-green-600 hover:text-green-800"
                      >
                        ✔
                      </button>
                      <button
                        onClick={() => deleteTask(t._id, "todos")}
                        className="text-red-500 hover:text-red-700"
                      >
                        ✖
                      </button>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </motion.div>

          {/* ---------------- COMPLETED ---------------- */}
          <motion.div
            className="bg-white/40 backdrop-blur-md rounded-2xl shadow-xl p-6 border border-white/30"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Completed</h2>
            <motion.ul className="space-y-3" layout>
              <AnimatePresence>
                {completed.length === 0 && (
                  <motion.p
                    key="empty-completed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gray-600"
                  >
                    No completed tasks yet.
                  </motion.p>
                )}
                {completed.map((t) => (
                  <motion.li
                    key={t._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -10 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(187,247,208,0.8)" }}
                    className="flex justify-between items-center bg-green-100 rounded-lg px-3 py-2"
                  >
                    <span className="line-through text-gray-600">
                      {t.text || t.title}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => restoreTask(t._id)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        ⟳
                      </button>
                      <button
                        onClick={() => deleteTask(t._id, "completed")}
                        className="text-red-500 hover:text-red-700"
                      >
                        ✖
                      </button>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Todo;
