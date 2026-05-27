const menuBtn =
document.getElementById("menu-btn");

const navLinks =
document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


const homeSection =
document.getElementById("homeSection");

const taskSection =
document.getElementById("taskSection");

const aboutSection =
document.getElementById("aboutSection");


const homeBtn =
document.getElementById("homeBtn");

const taskBtn =
document.getElementById("taskBtn");

const aboutBtn =
document.getElementById("aboutBtn");


function hideSections(){

    homeSection.classList.add("hidden");

    taskSection.classList.add("hidden");

    aboutSection.classList.add("hidden");

}


homeBtn.addEventListener("click", () => {

    hideSections();

    homeSection.classList.remove("hidden");

});


taskBtn.addEventListener("click", () => {

    hideSections();

    taskSection.classList.remove("hidden");

});


aboutBtn.addEventListener("click", () => {

    hideSections();

    aboutSection.classList.remove("hidden");

});


const taskInput =
document.getElementById("taskInput");

const addTaskBtn =
document.getElementById("addTaskBtn");

const taskList =
document.getElementById("taskList");


addTaskBtn.addEventListener("click", () => {

    const taskText = taskInput.value;

    if(taskText === ""){

        alert("Please enter a task");

        return;
    }

    const taskCard =
    document.createElement("div");

    taskCard.classList.add("task-card");


    const taskName =
    document.createElement("p");

    taskName.innerText = taskText;


    const deleteBtn =
    document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.classList.add("delete-btn");


    deleteBtn.addEventListener("click", () => {

        taskCard.remove();

    });


    taskCard.appendChild(taskName);

    taskCard.appendChild(deleteBtn);

    taskList.appendChild(taskCard);


    taskInput.value = "";

});