export interface TodoList {
    name:string
    tasks:Task[]
}

export interface Task {
    description:string
    priority:string
    due:string
}