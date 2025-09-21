import { Component, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';

import { type Task } from './task.model';
import { CardComponent } from '../../shared/card/card.component';
import { TasksService } from '../tasks.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-task',
  standalone: true,
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
  imports: [DatePipe, CardComponent],
})
export class TaskComponent {
  task = input.required<Task>();
  private tasksService = inject(TasksService);

  //for resolveUserTask function in the TasksComponent
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  onComplete() {
    this.tasksService.removeTask(this.task().id);
    //if we used resolveUserTasks resolver in the TasksComponent then we would have to refetch the tasks again after removing a task but since we are using a signal in the TasksService to manage the tasks state, the tasks will be updated automatically and the UI will be updated accordingly

    //so for resolvers, we have to refetch the data again after making any changes to the data.
    // this.router.navigate(['./'], { 
    //   relativeTo: this.activatedRoute,
    //   onSameUrlNavigation: 'reload', // to reload the route even if we are navigating to the same route even if there is no change in the url
    //   queryParamsHandling: 'preserve', // to preserve the query parameters while navigating (earlier it was getting removed)

    // }); // navigate to the same route to refetch the data using resolver
  }
}
