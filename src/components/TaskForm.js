
// src/components/TaskForm.js
import React, { useState } from "react";
import axios from "axios";

function TaskForm({ onTaskAdded }) {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "",
  });

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8080/api/tasks", task);
    setTask({ title: "", description: "", status: "" });
    onTaskAdded();
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        name="title"
        placeholder="Task Title"
        value={task.title}
        onChange={handleChange}
        style={styles.input}
        required
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={task.description}
        onChange={handleChange}
        style={styles.input}
        required
      />
      <input
        type="text"
        name="status"
        placeholder="Status (Pending / Completed)"
        value={task.status}
        onChange={handleChange}
        style={styles.input}
        required
      />
      <button type="submit" style={styles.button}>
        ➕ Add Task
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    marginBottom: "25px",
    flexWrap: "wrap",
  },
  input: {
    padding: "10px 14px",
    borderRadius: "10px",
    border: "1px solid #444",
    backgroundColor: "#1e1e1e",
    color: "#fff",
    width: "200px",
    transition: "all 0.3s ease",
  },
  button: {
    backgroundColor: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "10px 20px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  },
};

export default TaskForm;
