import { Routes } from "@angular/router";

import { TasksComponent } from "../tasks/tasks.component";
import { canLeavePage, NewTaskComponent } from "../tasks/new-task/new-task.component";

export const routes: Routes = [
            {
                path: '', // when the path is just users/userId
                redirectTo: 'tasks',
                pathMatch: 'prefix', // redirecting to tasks if no child route is provided- this is done to show tasks by default when user navigates to userId route
            },
            {
                path: 'tasks', // <our url 0r domain>/users/userId/tasks
                component: TasksComponent,
                // runGuardsAndResolvers: 'always', 
                // //even if we are navigating to the same route, the guards and resolvers will run again

                // to re-run the resolver when query parameters change
                // // resolver dont usually re-ececute on query parameter change only in route path change
                // // this will re-run the resolver when either the route parameters or the query parameters change

                // resolve: {
                //     userTasks: resolveUserTasks,
                // }
            },
            {
                path: 'tasks/new', // <our url 0r domain>/users/userId/tasks/new
                component: NewTaskComponent,
                canDeactivate: [canLeavePage], // canDeactivate guard to prevent navigating away from the form if there are unsaved changes
            },
        ]