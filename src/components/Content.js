import React, { useState, useEffect } from "react";
import { FaTrashAlt } from 'react-icons/fa';

function Content() {
  // Load from localStorage if available
  const getStoredTasks = () => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Practice Coding", completed: true },
      { id: 2, text: "Play Cricket", completed: false },
      { id: 3, text: "Read about AI", completed: false }
    ];
  };

  const [tasks, setTasks] = useState(getStoredTasks);
  const [newTask, setNewTask] = useState("");

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="content">
      <div className="add-task">
        <input
          type="text"
          placeholder="Enter new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span className={task.completed ? "completed" : ""}>
              {task.text}
            </span>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              <FaTrashAlt  className="delete-icon"/> 
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Content;
