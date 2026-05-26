function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    if(taskInput.value === ""){
        alert("Enter task");
        return;
    }

    let li = document.createElement("li");
    li.textContent = taskInput.value;

    taskList.appendChild(li);

    taskInput.value = "";
}