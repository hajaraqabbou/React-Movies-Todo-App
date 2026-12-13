import { useState } from "react";
import "./TodoList.css";

export default function TodoList({ tasks, setTasks }) {
  const [title, setTitle] = useState("");

  function addTask(event) {
    event.preventDefault();
    const text = title.trim();
    if (!text) return;

    const newTask = { id: crypto.randomUUID(), text, done: false };
    setTasks((previous) => [...previous, newTask]);
    setTitle("");
  }

  function toggleTask(id) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((previous) => previous.filter((task) => task.id !== id));
  }

  return (
    <section className="todo" aria-label="Liste des tâches">
      <form className="todo-form" onSubmit={addTask}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Nouvelle tâche"
          aria-label="Nouvelle tâche"
          required
        />
        <button type="submit" aria-label="Ajouter la tâche">+</button>
      </form>

      {tasks.length === 0 && <p>Aucune tâche pour le moment.</p>}

      <ul className="todo-list">
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              {task.done ? <s>{task.text}</s> : <span>{task.text}</span>}
            </label>

            <button
              type="button"
              aria-label={`Supprimer ${task.text}`}
              onClick={() => deleteTask(task.id)}
            >
              🗑
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}