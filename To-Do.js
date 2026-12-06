let btn = document.getElementById("btn");
let inp = document.getElementById("inp");
let list = document.getElementById("list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Reusable function to create a task item with Done & Delete buttons
function createTaskElement(taskText) {
  let li = document.createElement("li");
  let span = document.createElement("span");
  span.innerText = taskText;

  let done = document.createElement("button");
  done.classList.add("done");
  done.innerText = "Done";

  let dlt = document.createElement("button");
  dlt.classList.add("delete");
  dlt.innerText = "Delete";

  li.appendChild(span);
  li.appendChild(done);
  li.appendChild(dlt);
  list.appendChild(li);
}

// Load saved tasks on page refresh
tasks.forEach((task) => {
  createTaskElement(task);
});

btn.addEventListener("click", () => {
  if (inp.value.trim() === "") {
    alert("Enter text");
    return;
  }

  tasks.push(inp.value);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  createTaskElement(inp.value);

  inp.value = "";
});

list.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    let li = e.target.parentElement;
    let taskText = li.querySelector("span").innerText;

    // Remove from tasks array and update localStorage
    tasks = tasks.filter((t) => t !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    li.remove();
  } else if (e.target.classList.contains("done")) {
    e.target.parentElement.classList.toggle("completed");
  }
});
