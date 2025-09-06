export default class Task{
    constructor(title, description=null, dueDate, priority, completed){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.completed = completed;
    }

    getTitle(){
        return this.title;
    }

    getDueDate(){
        return this.dueDate;
    }

    getPriority(){
        return this.priority;
    }

    getCompleted(){
        return this.completed;
    }

    toggleCompleted(){
        this.completed = !(this.completed);
    }

    updateTitle(title){
        this.title = title;
    }

    updateDescription(description){
        this.description = description;
    }

    updateDueDate(dueDate){
        this.dueDate = dueDate;
    }
}