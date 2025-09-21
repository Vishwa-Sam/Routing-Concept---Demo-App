import { Component, computed, DestroyRef, inject, input, signal } from '@angular/core';

import { TaskComponent } from './task/task.component';
import { Task } from './task/task.model';
import { TasksService } from './tasks.service';
import { ActivatedRoute, ResolveFn, RouterLink } from "@angular/router";

@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [TaskComponent, RouterLink],
})
export class TasksComponent {
  userId = input.required<string>(); 
  // to get the userId from the route parameter to display tasks of that user

  private tasksService = inject(TasksService);

  // sort = input<'asc' | 'desc'>(); 
  // to get the sort order from the query parameter this is binded automatically to the query parameter 'sort' in the url by withcomponentbinding() in the routes configuration

  userTasks = computed(() => 
    this.tasksService.allTasks().filter((task) => task.userId === this.userId())// filtering the tasks based on the userId
    .sort((a, b) => {
      if (this.sort() === 'new') {
        return a.dueDate > b.dueDate ? -1 : 1; // for descending order
      } else {
        return a.dueDate > b.dueDate ? 1 : -1; // for ascending order
      }
    })  
  )

  // using observable for query parameters
  sort = signal< 'old' | 'new'>('new'); // default sort order is descending
  private activatedRoute = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);
  
  ngOnInit() {
    const subscription = this.activatedRoute.queryParams.subscribe({
      next: (params) => this.sort.set(params['sort']),
    });
    this.destroyRef.onDestroy(() => subscription.unsubscribe())// default sort order is ascending
  }
} 

// export const resolveUserTasks: ResolveFn<Task[]> = (
//   activatedRouteSnapshot,
//   routerState
// ) => {
//   const order = activatedRouteSnapshot.queryParams['order'];
//   const tasksService = inject(TasksService);
//   const tasks = tasksService
//     .allTasks()
//     .filter(
//       (task) => task.userId === activatedRouteSnapshot.paramMap.get('userId')
//     );

//   if (order && order === 'old') {
//     tasks.sort((a, b) => (a.id > b.id ? 1 : -1));
//   } else {
//     tasks.sort((a, b) => (a.id > b.id ? -1 : 1));
//   }

//   return tasks.length ? tasks : [];
// };