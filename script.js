alert("1");
const addTaskBtn = document.querySelector("#addTaskBtn");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
        const taskItem = document.createElement("div");
        taskItem.classList.add("taskItem");
        taskItem.innerHTML = `
            <input type="checkbox" class="taskCheckbox">
            <p>${taskText}</p>
            <button class="deleteTaskBtn">Delete</button>
        `;
        taskList.appendChild(taskItem);
        taskInput.value = "";
        const deleteBtn = taskItem.querySelector(".deleteTaskBtn");
        deleteBtn.addEventListener("click", function() {
            taskList.removeChild(taskItem);
        });
    }
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }else return;
});


