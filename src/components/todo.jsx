import { useState } from "react";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleChange = (e) => {
    setNewTask(e.target.value);
  };

  const handleAdd = () => {
    if (newTask.trim() === "") return;

    const newItem = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newItem]);
    setNewTask("");
  };

  const handleDelete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  const handleCheck = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="container">
      <h1>To Do List</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAdd();
        }}
      >
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter task"
            value={newTask}
            onChange={handleChange}
          />
          <button type="submit">Add</button>
        </div>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => handleCheck(task.id)}
            />

            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                marginLeft: "10px",
                marginRight: "10px",
              }}
            >
              {task.text}
            </span>

            <button onClick={() => handleDelete(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;