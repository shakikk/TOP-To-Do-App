import "./styles.css";
import Project from "./project";
import Task from "./task";

const projects = [];


const project = new Project("Default");
projects.push(project);

let currentProject = project;

project.addTask(new Task("Get milk", "Need ASAP", "3/9/25", "High", false));
project.addTask(new Task("Get more milk", "Need ASAP", "3/9/25", "Medium", false));
project.addTask(new Task("Get some more milk", "Need ASAP", "3/9/25", "Low", false));

function setProject(){
    const projectList = document.querySelector("#projects-container");

    projectList.addEventListener("click", (e) => {
        if(e.target.matches(".project")){
            const clickedTitle = e.target.textContent;
            currentProject = projects.find(p => p.getTitle() === clickedTitle);
            console.log(currentProject);
            refreshProjects();
            refreshTasks();
        }
    });
}

function renderTasks(){
    const tasksList = document.querySelector("#tasks-container");
    
    currentProject.getTasks().forEach(task => {
        const li = document.createElement("li");
        li.classList.add("task");
        li.textContent = task.getTitle();
        if(task.getPriority() === "High"){
            li.style.borderLeft="4px solid red";
        }
        else if(task.getPriority() === "Medium"){
            li.style.borderLeft="4px solid orange";
        }
        else if(task.getPriority() === "Low"){
            li.style.borderLeft="4px solid green";
        }
        tasksList.appendChild(li);

        const div = document.createElement("div");
        div.classList.add("task-icons");
        const edit = document.createElement("p");
        const trash = document.createElement("p");
        edit.textContent = "🖋️";
        trash.textContent = "🗑️";
        div.appendChild(edit);
        div.appendChild(trash);
        li.appendChild(div);
    });

    tasksList.addEventListener("click", (e) => {
        if(e.target.matches(".task")){
            console.log("clicked!");
        }
    });
}

function refreshTasks(){
    document.querySelectorAll(".task").forEach(task => task.remove());
    renderTasks();
}

function clearTaskForm(){
    document.querySelector("#task-title").value = "";
    document.querySelector("#task-description").value = "";
    document.querySelector("#task-due-date").value = "";
    document.querySelector("#task-priority").value = "";
    document.querySelector("#task-completed").value = "";

}

function renderProjects(){
    const projectList = document.querySelector("#projects-container");

    projects.forEach(project => {
        const li = document.createElement("li");
        li.classList.add("project");
        li.textContent = project.getTitle();
        projectList.appendChild(li);
    });
}

function refreshProjects(){
    document.querySelectorAll(".project").forEach(project => project.remove());
    renderProjects();
}

function clearProjectsForm(){
    document.querySelector("#project-title").value= "";
}

const newTaskButton = document.querySelector("#new-task-button");
const newProjectButton = document.querySelector("#new-project-button");
const submitNewTaskButton = document.querySelector("#submit-new-task-button");
const submitNewProjectButton = document.querySelector("#submit-new-project-button");

newTaskButton.addEventListener("click", () => {
    const newTaskForm = document.querySelector("#new-task-form");
    newTaskForm.style.display !== "grid" ? newTaskForm.style.display = "grid" : newTaskForm.style.display = "none";
});

newProjectButton.addEventListener("click", () => {
    const newProjectForm = document.querySelector("#new-project-form");
    newProjectForm.style.display !== "grid" ? newProjectForm.style.display = "grid" : newProjectForm.style.display = "none";
});

submitNewTaskButton.addEventListener("click", (event) => {
    event.preventDefault();

    if(document.querySelector("#new-task-form").checkValidity()){
        const title = document.querySelector("#task-title").value;
        const description = document.querySelector("#task-description").value;
        const dueDate = document.querySelector("#task-due-date").value;
        const priority = document.querySelector("#task-priority").value;
        const completed = document.querySelector("#task-completed").value;

        currentProject.addTask(new Task(title, description, dueDate, priority, completed));
        document.querySelector("#new-task-form").style.display="none";
        clearTaskForm();
        refreshTasks();
    }
});

submitNewProjectButton.addEventListener("click", (event) => {
    event.preventDefault();

    if(document.querySelector("#new-project-form").checkValidity()){
        const title = document.querySelector("#project-title").value;

        projects.push(new Project(title));
        document.querySelector("#new-project-form").style.display="none";
        clearProjectsForm();
        refreshProjects();
    }
});

renderTasks();
renderProjects();
setProject();