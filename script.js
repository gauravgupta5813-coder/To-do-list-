const addBtn = document.getElementById("add-btn");
const todoInput = document.getElementById("todo-input");
const clearAllBtn = document.getElementById("Selectall");
const todoItemsContainer = document.getElementById("todo-items-container");

addBtn.addEventListener("click", () => {
  const value = todoInput.value.trim();
  if (value === "") return;

  const li = document.createElement("li");
  li.innerText = value + " ";

  const delBtn = document.createElement("button");
  delBtn.innerText = "X";

  li.appendChild(delBtn);
  todoItemsContainer.appendChild(li);

  todoInput.value = "";
});

todoItemsContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    e.target.parentElement.remove();
  }
});

clearAllBtn.addEventListener("click", () => {
  todoItemsContainer.innerHTML = "";
});
