import { Component, Input } from '@angular/core';
import { Task } from '../models';

@Component({
  selector: 'app-completed',
  imports: [],
  templateUrl: './completed.html',
  styleUrl: './completed.css',
})
export class Completed {

  // Data pulled from app.component which in turn received the array processed from pending.component earlier
  @Input()
  completedTasks:Task[] = []
}
