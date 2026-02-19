// Developed by Ubaidulla
// Cognifyz Internship – Task 6

const API = "/api";

// REGISTER
async function register() {
  const name = document.getElementById("rName").value;
  const email = document.getElementById("rEmail").value;
  const password = document.getElementById("rPassword").value;

  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  document.getElementById("msg").textContent = data.message || "Registered";
}

// LOGIN
async function login() {
  const email = document.getElementById("lEmail").value;
  const password = document.getElementById("lPassword").value;

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("msg").textContent = "Login failed";
  }
}

// FETCH TASKS
async function loadTasks() {
  const token = localStorage.getItem("token");
  if (!token) return;

  const res = await fetch(`${API}/tasks`, {
    headers: { Authorization: token }
  });

  const tasks = await res.json();
  const div = document.getElementById("tasks");
  div.innerHTML = "";

  tasks.forEach(t => {
    const el = document.createElement("div");
    el.className = "task";
    el.textContent = t.title;
    div.appendChild(el);
  });
}

// ADD TASK
async function addTask() {
  const token = localStorage.getItem("token");
  const title = document.getElementById("taskTitle").value;

  await fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify({ title })
  });

  document.getElementById("taskTitle").value = "";
  loadTasks();
}

// LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location.href = "index.html";
}

// Auto load tasks on dashboard
if (window.location.pathname.includes("dashboard")) {
  loadTasks();
}
