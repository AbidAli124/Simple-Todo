let addBtn = document.getElementById("addTaskButton");
let delBtn = document.getElementById("delTaskButton");
let taskList = document.querySelector("#taskList");
let userInput = document.getElementById("taskInput");

addBtn.addEventListener("click", function () {
    if (userInput.value === "") {
        alert("Please enter a task");
    } else {
        let li = document.createElement("li");
        li.textContent = userInput.value;

        let editBtn = document.createElement("button");
        let deltBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        deltBtn.textContent = "Delete";

        editBtn.classList.add("edit-btn");
        deltBtn.classList.add("delete-btn");

        li.appendChild(editBtn);
        li.appendChild(deltBtn);


        taskList.appendChild(li);

        userInput.value = "";

        li.addEventListener("click", function (e) {
            if (e.target === editBtn || e.target === deltBtn) return;
            li.classList.toggle("completed");
        });

        deltBtn.addEventListener("click", function () {
            li.remove();
        });

        // Edit Task in Input
        editBtn.addEventListener("click", function () {
            userInput.value = li.firstChild.textContent; 
            li.remove(); 
        });
    }
});

//  Delete All Tasks
delBtn.addEventListener("click", function () {
    taskList.innerHTML = "";
});

userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addBtn.click();
    }
});

