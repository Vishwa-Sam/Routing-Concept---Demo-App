import { CanMatchFn, RedirectCommand, Router, Routes } from "@angular/router";

import { routes as userRoutes } from "./users/users.routes";
import { NoTaskComponent } from "./tasks/no-task/no-task.component";
import { resolveTitle, resolveUserName, UserTasksComponent } from "./users/user-tasks/user-tasks.component";
import { NotFoundComponent } from "./not-found/not-found.component";
import { inject } from "@angular/core";

const dummyCanMatch: CanMatchFn = (route , segments) => {
    const router = inject(Router)
    const shouldAllowAccess = Math.random();
    if (shouldAllowAccess < 0.5) {
        return true; // can be used to check if the user is authenticated or not
    } 
    return  new RedirectCommand(router.parseUrl('/unauthorized')); // redirect to unauthorized if not authenticated   
}

export const routes: Routes = [
    {   
        path: '', // <our url 0r domain>/
        component: NoTaskComponent,
    },
    {
        path: 'users/:userId', // <our url 0r domain>/users/userId-which will be dynamic
        component: UserTasksComponent,
        children: userRoutes, // child routes for user tasks and new task routes which is transffered from users.routes.ts file
        canMatch: [dummyCanMatch], // we can use route guards here to protect the route from unauthorized access
        resolve: {
            userName: resolveUserName // we can use resolvers to fetch dynamic data and the user name is the input binding in that component
        },
        title: resolveTitle, // dynamic title using resolver
    },
    {
        path: '**', // wildcard route to catch all invalid routes and redirect to not found page
        component: NotFoundComponent,

    }
]