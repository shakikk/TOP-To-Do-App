import Project from "../src/project.js";
import Task from "../src/task.js";

test("Test create project", () => {
    const project = new Project("Errands");
    expect(project.title).toBe("Errands");
});

test("Test add task to project", () => {
    const project = new Project("Errands");
    const task = new Task("Get milk", "Need ASAP", "3/9/25", "High", false);
    project.addTask(task);
    expect(project.tasks).toContain(task);
});

test("Test remove task from project", () => {
    const project = new Project("Errands");
    const task = new Task("Get milk", "Need ASAP", "3/9/25", "High", false);
    project.addTask(task);
    project.removeTask(task);
    expect(project.tasks).not.toContain(task);
})