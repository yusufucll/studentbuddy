/**
 * To-Do List Module (User Story 3)
 * Handles task creation and dynamic list rendering.
 */

document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const todoList = document.getElementById("todo-list");

  const tasks = [];

  // Renders all tasks into the list
  function renderTasks() {
    todoList.innerHTML = "";

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = "todo-item";
      li.textContent = task.text;
      todoList.appendChild(li);
    });
  }

  // Adds a new task and updates the list
  function addTask(text) {
    const cleanText = text.trim();
    if (!cleanText) return;

    tasks.push({
      id: Date.now(),
      text: cleanText,
      completed: false
    });

    renderTasks();
  }

  // Handle form submit
  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(todoInput.value);
    todoInput.value = "";
    todoInput.focus();
  });

  renderTasks();
});
