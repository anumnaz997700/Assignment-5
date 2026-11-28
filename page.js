let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

function addTask(){
let text = taskInput.value;
if (text === ""){
    return;
}
let li = document.createElement("li");
let span = document.createElement("span");
span.textContent = text;

let editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.className = "edit";
editBtn.onclick = function (){
if (editBtn.textContent === "Edit") {
    span.contentEditable = true;
    span.focus();
    editBtn.textContent = "Save";
}else{
    span.contentEditable = false;
    editBtn.textContent = "Edit";
}
};

let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.className = "delete";
deleteBtn.onclick = function (){
li.remove();
};

li.appendChild(span);
li.appendChild(editBtn);
li.appendChild(deleteBtn);
taskList.appendChild(li);

taskInput.value = "";
}
function resetTasks(){
    taskList.innerHTML = "";
}