/**
 * To-Do List Module (User Story 3)
 * Handles task creation and dynamic list rendering.
 */

document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const todoList = document.getElementById("todo-list");
  const todoCount = document.getElementById("todo-count");
  const filterButtons = document.querySelectorAll(".todo-filter-btn");

  const STORAGE_KEY = "studentbuddy_tasks";
  let tasks = loadTasks();
  let currentFilter = "all";

  // Loads saved tasks from localStorage
  function loadTasks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  }

  // Saves current tasks to localStorage
  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  // Toggles completed state for a task
  function toggleTask(id) {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
  }

  // Removes a task by id
  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
  }

  // Updates remaining task counter
  function updateCount() {
    const remaining = tasks.filter((task) => !task.completed).length;
    todoCount.textContent = remaining === 1 ? "1 taak over" : `${remaining} taken over`;
  }

  // Returns tasks matching the active filter
  function getFilteredTasks() {
    if (currentFilter === "active") {
      return tasks.filter((task) => !task.completed);
    }
    if (currentFilter === "completed") {
      return tasks.filter((task) => task.completed);
    }
    return tasks;
  }

  // Renders filtered tasks into the list
  function renderTasks() {
    todoList.innerHTML = "";
    updateCount();

    const visibleTasks = getFilteredTasks();
    if (visibleTasks.length === 0) {
      const empty = document.createElement("li");
      empty.className = "todo-empty";
      empty.textContent = "Geen taken in deze weergave.";
      todoList.appendChild(empty);
      return;
    }

    visibleTasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = "todo-item";

      const left = document.createElement("label");
      left.className = "todo-left";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.addEventListener("change", () => toggleTask(task.id));

      const span = document.createElement("span");
      span.className = task.completed ? "todo-text completed" : "todo-text";
      span.textContent = task.text;

      left.appendChild(checkbox);
      left.appendChild(span);

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "todo-delete-btn";
      deleteBtn.textContent = "🗑️";
      deleteBtn.title = "Verwijder taak";
      deleteBtn.setAttribute("aria-label", "Verwijder taak");
      deleteBtn.addEventListener("click", () => deleteTask(task.id));

      li.appendChild(left);
      li.appendChild(deleteBtn);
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

    saveTasks();
    renderTasks();
  }

  // Handle form submit
  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(todoInput.value);
    todoInput.value = "";
    todoInput.focus();
  });

  // Handle filter button clicks
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-todo-filter");
      renderTasks();
    });
  });

  renderTasks();
});
