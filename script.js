let tasks = [];
let filter = "all";

window.onload = () => {
  const saved = localStorage.getItem("tasks");
  if (saved) tasks = JSON.parse(saved);
  renderTasks();
};

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  filter-btn. 
  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
            <div>
                <input type="checkbox" ${
                  task.completed ? "checked" : ""
                } onchange="toggleTask(${index})">
                <span class="text">${task.text}</span>
            </div>
            <div class="actions">
                <button class="edit" onclick="editTask(${index})">Editar</button>
                <button onclick="deleteTask(${index})">Excluir</button>
            </div>
        `;

    list.appendChild(li);
  });

  updateCounter();
}

document.getElementById("add-task").addEventListener("click", () => {
  const input = document.getElementById("new-task");
  const text = input.value.trim();
  if (text === "") return;

  tasks.push({ text, completed: false });
  input.value = "";
  save();
  renderTasks();
});

function toggleTask(i) {
  tasks[i].completed = !tasks[i].completed;
  save();
  renderTasks();
}

function editTask(i) {
  const novoTexto = prompt("Editar tarefa:", tasks[i].text);
  if (novoTexto !== null && novoTexto.trim() !== "") {
    tasks[i].text = novoTexto;
    save();
    renderTasks();
  }
}

function deleteTask(i) {
  tasks.splice(i, 1);
  save();
  renderTasks();
}

document.getElementById("clear-completed").addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  save();
  renderTasks();
});

document.querySelectorAll(".filters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filters .active").classList.remove("active");
    btn.classList.add("active");
    filter = btn.dataset.filter;
    renderTasks();
  });
});

function updateCounter() {
  const count = tasks.filter((task) => !task.completed).length;
  document.getElementById(
    "task-counter"
  ).textContent = `${count} tarefa(s) pendente(s)`;
}
