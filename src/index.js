import "./styles.css";
import Project from "./project";
import Task from "./task";

let projects = [];

function saveProjects(){
    localStorage.setItem("projects", JSON.stringify(projects));
}

function loadProjects(){
    const storedProjects = JSON.parse(localStorage.getItem("projects"));
    if (!storedProjects) return loadDummyProjects();

    return storedProjects.map(data => {
        const project = new Project(data.title);
        data.tasks.forEach(task => {
            project.addTask(new Task(
                task.title,
                task.description,
                task.dueDate,
                task.priority,
                task.completed
            ));
        });
        return project;
    });
}

function loadDummyProjects(){
    let projects = [];
    let project = new Project("Errands");
    projects.push(project);

    project.addTask(new Task("Get prescription from pharmacy", "Need ASAP!", "09/08/45", "High", false));
    project.addTask(new Task("Get milk", "Need ASAP", "09/08/45", "High", false));
    project.addTask(new Task("Get more milk", "Need ASAP", "09/10/45", "Medium", false));
    project.addTask(new Task("Get some more milk", "Need ASAP", "09/08/45", "Low", false));

    project = new Project("Study");
    projects.push(project);

    project.addTask(new Task("Study for computer science exam", "Think of your goals!", "09/31/25", "High", false));
    return projects;
}

loadProjects().forEach(project => {
    projects.push(project);
})

let currentProject = projects[0];

function setProject(){
    const projectList = document.querySelector("#projects-container");

    projectList.addEventListener("click", (e) => {
        if(e.target.matches(".project")){
            const clickedTitle = e.target.textContent;
            currentProject = projects.find(p => p.getTitle() === clickedTitle);
            refreshProjects();
            refreshTasks();
        }
    });
}

function renderTasks(){
    const tasksList = document.querySelector("#tasks-container");
    
    currentProject.getTasks().forEach((task, index) => {
        const taskDiv = document.createElement("div");
        taskDiv.classList.add("task");
        taskDiv.id = index;

        const taskTitle = document.createElement("p");
        taskTitle.textContent = task.getTitle();
        taskDiv.appendChild(taskTitle);

        if(task.getPriority() === "High"){
            taskDiv.style.borderLeft="4px solid red";
        }
        else if(task.getPriority() === "Medium"){
            taskDiv.style.borderLeft="4px solid orange";
        }
        else if(task.getPriority() === "Low"){
            taskDiv.style.borderLeft="4px solid green";
        }
        tasksList.appendChild(taskDiv);

        const taskLowerDiv = document.createElement("div");
        taskLowerDiv.classList.add("task-lower");
        const taskDescription = document.createElement("p");
        taskDescription.textContent = `${task.getDescription()}`;
        const taskDueDate = document.createElement("p");
        taskDueDate.textContent = `Due: ${task.getDueDate()}`;
        taskLowerDiv.appendChild(taskDescription);
        taskLowerDiv.appendChild(taskDueDate);
        taskDiv.appendChild(taskLowerDiv);

        if(task.getCompleted() === true){ 
            taskTitle.style.textDecoration = "line-through"; 
            taskDescription.style.textDecoration = "line-through";
            taskDueDate.style.textDecoration = "line-through";
        }

        const taskIconsDiv = document.createElement("div");
        taskIconsDiv.classList.add("task-icons");
        const edit = document.createElement("p");
        const trash = document.createElement("p");

        //edit.textContent = "🖋️";
        trash.textContent = "🗑️";
        taskIconsDiv.appendChild(edit);
        taskIconsDiv.appendChild(trash);
        taskDiv.appendChild(taskIconsDiv);

        trash.addEventListener("click", () => {
            currentProject.removeTask(index);
            refreshTasks();
        });

        taskTitle.addEventListener("click", () => {
            currentProject.toggleTaskCompletion(index);
            refreshTasks();
        })
    });
    saveProjects();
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
        const p = document.createElement("p");
        p.classList.add("project");
        p.textContent = project.getTitle();
        projectList.appendChild(p);

        if(project === currentProject){
            p.style.fontWeight = 600;
        }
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

        if(title === currentProject.getTitle()){
            alert("Sorry, you cannot create two projects with the same name.");
            return;
        }

        projects.push(new Project(title));
        document.querySelector("#new-project-form").style.display="none";
        clearProjectsForm();
        refreshProjects();
    }
});

renderTasks();
renderProjects();
setProject();