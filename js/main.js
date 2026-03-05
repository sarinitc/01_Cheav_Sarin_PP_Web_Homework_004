function openDialog() {
      document.getElementById("dialog").classList.remove("hidden");
      document.getElementById("dialog").classList.add("flex");
    }

    function closeDialog() {
      document.getElementById("dialog").classList.add("hidden");
      document.getElementById("dialog").classList.remove("flex");
    }
//  function addTask() {

//   let input = document.getElementById("taskInput");
//   let task = input.value.trim();

//   if (task === "") {
//     alert("Task must be filled out");
//     return;
//   }

//   console.log("Task added:", task);

// }
function addTask(){
  const taskInput= document.getElementById("taskInput");
  const task=taskInput.value.trim();
  if(task===""){
    alert("Pls input your Homework!!");
    return;
  }
}
function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();

  // if empty -> alert
  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  // create a new UI element (row)
  const container = document.getElementById("taskContainer");

  const row = document.createElement("div");
  row.className =
    "grid grid-cols-4 items-center bg-white border border-gray-300 rounded-xl h-16 text-center w-full";

  row.innerHTML = `
  <div>${task}</div>
  <div>High</div>
  <div>To Do</div>
  <div class="flex justify-center gap-4">

    <!-- Edit Icon -->
    
    <button class="text-blue-600 hover:text-blue-800">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      stroke-width="2" stroke="currentColor" class="w-6 h-6">
        <path stroke-linecap="round" stroke-linejoin="round"
        d="M16.862 4.487l1.651-1.651a1.875 1.875 0 112.652 2.652L10.582 16.07
        a4.5 4.5 0 01-1.897 1.13l-3.685 1.054 1.054-3.685
        a4.5 4.5 0 011.13-1.897L16.862 4.487z"/>
      </svg>
    </button>

    <!-- Delete Icon -->
    <button onclick="this.closest('.grid').remove()" class="text-red-600 hover:text-red-800">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      stroke-width="2" stroke="currentColor" class="w-6 h-6">
        <path stroke-linecap="round" stroke-linejoin="round"
        d="M6 7h12M9 7v10m6-10v10M10 4h4a1 1 0 011 1v2H9V5
        a1 1 0 011-1zM5 7h14l-1 14H6L5 7z"/>
      </svg>
    </button>

  </div>
`;

  // add new row on top
  container.prepend(row);

  // ✅ clear input FOR SURE
  input.value = "";
  input.focus();

  // close dialog (optional)
  closeDialog();
}

function selectPriority(button){

const buttons = document.querySelectorAll(".priority-btn");

buttons.forEach(btn => {
  btn.classList.remove("bg-red-500","bg-yellow-500","bg-green-500","text-white");
});

if(button.innerText === "High"){
  button.classList.add("bg-red-500","text-white");
}

if(button.innerText === "Medium"){
  button.classList.add("bg-yellow-500","text-white");
}

if(button.innerText === "Low"){
  button.classList.add("bg-green-500","text-white");
}

}
let selectedPriority = "";
let selectedStatus = "";
function selectPriority(button){

const buttons = document.querySelectorAll(".priority-btn");

buttons.forEach(btn=>{
btn.classList.remove("bg-red-500","bg-yellow-500","bg-green-500","text-white");
});

if(button.innerText === "High"){
button.classList.add("bg-red-500","text-white");
selectedPriority = "High";
}

if(button.innerText === "Medium"){
selectedPriority = "Medium";
}

if(button.innerText === "Low"){
button.classList.add("bg-green-500","text-white");
selectedPriority = "Low";
}

}
function selectStatus(button){

const buttons = document.querySelectorAll(".status-btn");

buttons.forEach(btn=>{
btn.classList.remove("bg-cyan-500","text-white");
});

button.classList.add("bg-cyan-500","text-white");

selectedStatus = button.innerText;

}