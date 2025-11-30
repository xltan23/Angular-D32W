import { Component } from '@angular/core';
import { Todo } from './todo/todo';
import { Completed } from './completed/completed';
import { Pending } from './pending/pending';
import { Task, TodoList } from './models';

const TODOLIST:TodoList = {
  name:'XL',
  tasks:[
    {description:'Software Development',priority:'high',due:'31 Dec'}
  ]
}

@Component({
  selector: 'app-root',
  imports: [ Todo, Completed, Pending ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('todos-app');

  // Data to modify and feature on app.html
  data:TodoList = TODOLIST
  pendingTasks:Task[] = []
  completedTasks:Task[] = []

  // Method to process todo list
  processTodo(tl:TodoList) {
    for (var t of tl.tasks) {
      // Add tasks to pending tasks
      this.pendingTasks.push(t)
    }
  }

  // Method to shift pending task to completed tasks
  shiftToComplete(task:Task) {
    var i = this.pendingTasks.indexOf(task)
    // Remove pending task
    this.pendingTasks.splice(i,1)
    // Add selected pending task to completed tasks
    this.completedTasks.push(task)
  }
}
