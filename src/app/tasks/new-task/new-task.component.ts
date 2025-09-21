import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TasksService } from '../tasks.service';
import { CanDeactivateFn, Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  userId = input.required<string>();
  enteredTitle = signal('');
  enteredSummary = signal('');
  enteredDate = signal('');
  submitted = false;
  private tasksService = inject(TasksService);
  private router = inject(Router);

  onSubmit() {
    this.tasksService.addTask(
      {
        title: this.enteredTitle(),
        summary: this.enteredSummary(),
        date: this.enteredDate(),
      },
      this.userId()
    );

    this.submitted = true;

    this.router.navigate(['users', this.userId(), 'tasks'], { replaceUrl: true,  }); //replaceUrl to prevent going back to the form on back button so the user cannot resubmit the form or go back to the form(here the add task section)
  }
}

//canDeactivate guard can be used to prevent navigating away from the form if there are unsaved changes
export const canLeavePage: CanDeactivateFn<NewTaskComponent> = (component) => {
  if (component.submitted) {
    return true; // allow navigation if the form is already submitted
  }
  if (component.enteredTitle() || component.enteredSummary() || component.enteredDate()) {
    return confirm('You have unsaved changes. Do you really want to leave?');
  }
  return true; // allow navigation if no unsaved changes
}