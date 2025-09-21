import { provideRouter, withComponentInputBinding, withRouterConfig } from "@angular/router";

import { routes } from "./app.routes";

export const appConfig = {
    providers: [
        provideRouter(routes, withComponentInputBinding(), withRouterConfig({
            paramsInheritanceStrategy: 'always', // to make sure that the dynamic route parameters are inherited by the child routes so the user-id can be accessed in the child routes (like tasks and new task routes
        })), // to bind the route parameters to the component input properties we us withComponentInputBinding()
    ],
}