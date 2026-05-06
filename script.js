const input = document.getElementById("input");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
addBtn.addEventListener("click", function () {
  let task = input.value;
  console.log(task);
  let taskItem = document.createElement("div");
  taskItem.classList.add("taskitem")
  let container = document.createElement("div")
  let taskText = document.createElement("p")
  taskText.classList.add("task")
  let date = document.createElement("span")
  date.classList.add("date")
  date.innerText = new Date().toDateString();
  taskText.innerText = task;
  let deleteBtn = document.createElement("button")
  deleteBtn.innerText = "delete"
  container.appendChild(taskText);
  taskItem.appendChild(container);
  taskItem.appendChild(deleteBtn);
  container.appendChild(date)
  taskList.appendChild(taskItem);
  deleteBtn.addEventListener("click", function(){
    taskItem.remove();
  })
  input.value = "";
});
