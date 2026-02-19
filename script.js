let draggedType = null;

const elements = document.querySelectorAll(".element");
const formArea = document.getElementById("formArea");

/* Drag Start */
elements.forEach(el => {
  el.addEventListener("dragstart", () => {
    draggedType = el.getAttribute("data-type");
  });
});

/* Allow Drop */
formArea.addEventListener("dragover", (e) => {
  e.preventDefault();
});

/* Drop Event */
formArea.addEventListener("drop", () => {
  addField(draggedType);
});

/* Add Field Dynamically */
function addField(type) {
  let field = document.createElement("div");
  field.classList.add("field");

  let inputElement;

  if (type === "text") {
    inputElement = document.createElement("input");
    inputElement.placeholder = "Text Field";
  }

  if (type === "email") {
    inputElement = document.createElement("input");
    inputElement.type = "email";
    inputElement.placeholder = "Email Field";
  }

  if (type === "checkbox") {
    inputElement = document.createElement("input");
    inputElement.type = "checkbox";
  }

  if (type === "button") {
    inputElement = document.createElement("button");
    inputElement.textContent = "Submit";
  }

  // Remove Button
  let removeBtn = document.createElement("button");
  removeBtn.textContent = "X";
  removeBtn.classList.add("remove-btn");

  removeBtn.onclick = () => field.remove();

  field.appendChild(inputElement);
  field.appendChild(removeBtn);

  formArea.appendChild(field);
}
