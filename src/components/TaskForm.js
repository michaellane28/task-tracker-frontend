import React, { useState } from "react";
import API from "../api";

function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Form submitted!"); // 🔹 log 1: form submit triggered

  try {
    const response = await API.post("/tasks", { title, description, priority });
    console.log("POST response:", response.data); // 🔹 log 2: response from backend
    onTaskCreated(response.data);
    console.log("onTaskCreated called"); // 🔹 log 3: callback fired
    setTitle("");
    setDescription("");
    setPriority("Medium");
  } catch (error) {
    console.error("POST /tasks error:", error); // 🔹 log 4: POST error
  }
};

  return (
    <form className="form-background" onSubmit={handleSubmit}>
      <div className="form-top">
        <div className="form-top-left">
            <input
            placeholder="Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            />
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>
        </div>
        <div className="form-top-right">
            <button type="submit">Save</button>
        </div>
      </div>

      <div className="form-bottom">
        <textarea
        placeholder="Description..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        />
      </div>
    </form>
  );
}

export default TaskForm;