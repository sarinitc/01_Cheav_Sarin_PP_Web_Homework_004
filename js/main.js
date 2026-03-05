let selectedPriority = "";
let selectedStatus = "";
let editingRow = null;
let itemToDelete = null;

function openDialog() {
  document.getElementById("dialog").classList.remove("hidden");
  document.getElementById("dialog").classList.add("flex");
}

function closeDialog() {
  document.getElementById("dialog").classList.add("hidden");
  document.getElementById("dialog").classList.remove("flex");
}

function resetPriorityUI() {
  document.querySelectorAll(".priority-btn").forEach(btn => {
    // remove selected style
    btn.classList.remove("bg-red-500","bg-yellow-500","bg-green-500","text-white");

    // restore default text color
    const t = btn.innerText.trim();
    btn.classList.remove("text-red-500","text-yellow-500","text-green-500");

    if (t === "High") btn.classList.add("text-red-500");
    if (t === "Medium") btn.classList.add("text-yellow-500");
    if (t === "Low") btn.classList.add("text-green-500");
  });
}

function resetStatusUI() {
  document.querySelectorAll(".status-btn").forEach(btn => {
    btn.classList.remove("bg-cyan-600","text-white");
    btn.classList.add("bg-white","text-cyan-600");
  });
}

function selectPriority(button) {
  resetPriorityUI();

  const t = button.innerText.trim();

  // remove default text color when selected
  if (t === "High") button.classList.remove("text-red-500");
  if (t === "Medium") button.classList.remove("text-yellow-500");
  if (t === "Low") button.classList.remove("text-green-500");

  if (t === "High") button.classList.add("bg-red-500","text-white");
  if (t === "Medium") button.classList.add("bg-yellow-500","text-white");
  if (t === "Low") button.classList.add("bg-green-500","text-white");

  selectedPriority = t;
}

document.querySelectorAll(".status-btn").forEach(button => {
  button.addEventListener("click", function () {
    resetStatusUI();
    this.classList.remove("bg-white", "text-cyan-600");
    this.classList.add("bg-cyan-600", "text-white");
    selectedStatus = this.innerText.trim();
  });
});

function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();

  if (!task) return alert("Please enter a task!");
  if (!selectedPriority) return alert("Please choose priority!");
  if (!selectedStatus) return alert("Please choose status!");

  if (editingRow) {
    editingRow.children[0].innerText = task;
    editingRow.children[1].innerText = selectedPriority;
    editingRow.children[2].innerText = selectedStatus;

    editingRow = null;
    document.getElementById("saveBtn").innerText = "Add";
    closeDialog();
    return;
  }

  const container = document.getElementById("taskContainer");
  const row = document.createElement("div");
  row.className = "grid grid-cols-4 items-center bg-white border border-gray-300 rounded-xl h-16 text-center w-full";

  row.innerHTML = `
    <div>${task}</div>
    <div>${selectedPriority}</div>
    <div>${selectedStatus}</div>

    <div class="flex justify-center gap-4">
      <button onclick="editTask(this)" class="text-blue-600 hover:text-blue-800">✏️</button>
      <button onclick="setItemToDelete(this)" class="text-red-600 hover:text-red-800">🗑️</button>
    </div>
  `;

  container.prepend(row);

  input.value = "";
  closeDialog();
}

function editTask(btn) {
  editingRow = btn.closest(".grid");

  const task = editingRow.children[0].innerText.trim();
  const priority = editingRow.children[1].innerText.trim();
  const status = editingRow.children[2].innerText.trim();

  document.getElementById("taskInput").value = task;
  selectedPriority = priority;
  selectedStatus = status;

  resetPriorityUI();
  document.querySelectorAll(".priority-btn").forEach(b => {
    if (b.innerText.trim() === priority) selectPriority(b);
  });

  resetStatusUI();
  document.querySelectorAll(".status-btn").forEach(b => {
    if (b.innerText.trim() === status) {
      b.classList.remove("bg-white", "text-cyan-600");
      b.classList.add("bg-cyan-600", "text-white");
    }
  });

  document.getElementById("saveBtn").innerText = "Update";
  openDialog();
}

function setItemToDelete(btn) {
  itemToDelete = btn.closest(".grid");
  document.getElementById("confirm-dialog").showModal();
}

function deleteItem() {
  if (itemToDelete) {
    itemToDelete.remove();
    itemToDelete = null;
  }
  document.getElementById("confirm-dialog").close();
}