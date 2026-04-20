// === NEW: Dark Mode ===
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}

// === NEW: Search Function ===
function searchTasks() {
  const text = document.getElementById("search").value.toLowerCase();
  const tasks = document.querySelectorAll("#taskList li");
  tasks.forEach(task => {
    task.style.display = task.textContent.toLowerCase().includes(text) ? "flex" : "none";
  });
}

// === در تابع init() این خط رو اضافه کن (برای ذخیره تم) ===
function init() {
  // ... کد قبلی ...

  // Load saved theme
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
  
  saveToLocal();
  renderLists();
  renderTasks();
}