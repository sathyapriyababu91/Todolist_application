const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

window.onload = function () {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => createTask(task.text, task.completed));
};

function todoFunctionality() {
    if(input.value.trim() === ""){
        alert("Please enter your todo");
        return;
    }

    createTask(input.value, false);
    saveTask(input.value, false);
    input.value = "";
}

function createTask(text, completed) {
    const li = document.createElement("li");


const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.checked = completed;

const span = document.createElement("span");
span.innerText = text;

if(completed) {
    span.style.textDecoration = "line-through";
}

checkbox.onchange = function(){
    span.style.textDecoration = checkbox.checked ? "line-through" : "none";
    updateStorage();
};

const delBtn = document.createElement("button");
delBtn.innerText = "❌";
delBtn.classList.add("delete-btn");

delBtn.onclick = function (){
    const confirmDelete = confirm("Are you sure you want to delete?");
    if(confirmDelete){
      li.remove();
    updateStorage();
    }
    
};

li.appendChild(checkbox);
li.appendChild(span);
li.appendChild(delBtn);

list.appendChild(li);
}

function saveTask(text, completed) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text, completed });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStorage() {
    const allTasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        const text = li.querySelector("span").innerText;
        const completed = li.querySelector("input").checked;
        allTasks.push({ text, completed });
    });

    localStorage.setItem("tasks",JSON.stringify(allTasks));
}