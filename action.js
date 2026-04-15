const taskInputEl = document.getElementById("TaskInput");
const addBtn = document.getElementById("btn");
const listContainer = document.getElementById("list");
function addTask() {
  const textValue = taskInputEl.value;
  if (textValue === "") {
    alert("Please enter a task");
    return;
  }
  const li = document.createElement("li");
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  const taskSpan = document.createElement("span");
  taskSpan.textContent = textValue;
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", function () {
    listContainer.removeChild(li);
  });
  li.appendChild(checkBox);
  li.appendChild(taskSpan);
  li.appendChild(deleteBtn);
  listContainer.appendChild(li);
  taskInputEl.value = "";
}
addBtn.addEventListener("click", addTask);