import Task from "../src/task.js";

test("Test create task", () => {
    const task = new Task("Get milk", "Need ASAP", "3/9/25", "High", false);
    expect(task.title).toBe("Get milk");
    expect(task.description).toBe("Need ASAP");
    expect(task.dueDate).toBe("3/9/25");
    expect(task.priority).toBe("High");
    expect(task.completed).toBe(false);
});

test("Test update task title", () => {
    const task = new Task("Get milk", "Need ASAP", "3/9/25", "High", false);
    task.updateTitle("Get butter");
    expect(task.title).toBe("Get butter");
})

test("Test update task description", () => {
    const task = new Task("Get milk", "Need ASAP", "3/9/25", "High", false);
    task.updateDescription("Need it so dad can drink tea");
    expect(task.description).toBe("Need it so dad can drink tea");
})

test("Test update task due date", () => {
    const task = new Task("Get milk", "Need ASAP", "3/9/25", "High", false);
    task.updateDueDate("14/9/25");
    expect(task.dueDate).toBe("14/9/25");
});

test("Test toggle task completion", () => {
    const task = new Task("Get milk", "Need ASAP", "3/9/25", "High", false);
    task.toggleCompleted();
    expect(task.completed).toBe(true);
});


