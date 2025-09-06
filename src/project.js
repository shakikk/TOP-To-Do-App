export default class project{
    constructor(title){
        this.title = title;
        this.tasks = [];
    }

    getTitle(){
        return this.title;
    }

    getTasks(){
        return this.tasks;
    }
    
    addTask(task){
        this.tasks.push(task);
    }

    removeTask(task){
        this.tasks = this.tasks.filter(t => t !== task);
    }
}