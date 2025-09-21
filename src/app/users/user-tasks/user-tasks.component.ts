import { Component, computed, DestroyRef, inject, input } from '@angular/core';
import { UsersService } from '../users.service';
import { ActivatedRoute, ActivatedRouteSnapshot, ResolveFn, RouterLink, RouterOutlet, RouterStateSnapshot } from '@angular/router';


@Component({
  selector: 'app-user-tasks',
  standalone: true,
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
  imports: [RouterOutlet, RouterLink],
})
export class UserTasksComponent {
  userName = input.required<string>(); //for resolver
  // getting the userName from the parent route parameter using input decorator and withComponentInputBinding() in the route configuration for resolver functionality we can use resolvers to fetch dynamic data before loading the component


  // userId = input.required<string>();
  // private userService = inject(UsersService);

  // Later we will fetch the tasks of this user from a service
  // userName = computed(() => this.userService.users.find(u => u.id === this.userId())?.name ?? 'Unknown User'); //unknown user if user not found- fallback text


//   extracting userId from the route parameters using ActivatedRoute service and observables
//   userName = '' ;
//   private activatedRoute = inject(ActivatedRoute);
//   private destryRef = inject(DestroyRef);

//   ngOnInit() {
        // this.activatedRoute.snapshot.paramMap.get('userId'); // works but not the best way as it will not update if the route parameter changes while the component is still loaded

//     const subscription = this.activatedRoute.paramMap.subscribe({
//       next: (paramMap) => { 
//         this.userName = this.userService.users.find(u => u.id === paramMap.get('userId'))?.name || 'Unknown User';
//     }
//   })
//     this.destryRef.onDestroy(() => subscription.unsubscribe());
// }

}
export const resolveUserName: ResolveFn<String> = (activatedRoute: ActivatedRouteSnapshot, routerState: RouterStateSnapshot) => {
  const userService = inject(UsersService); // to make sure the service is available cuz this has list of dummy users
  const userName = userService.users.find(u => u.id === activatedRoute.paramMap.get('userId'))?.name || 'Unknown User';
  return userName;
}
// we can use resolvers to fetch dynamic data and pass the fetched data to the component using input function and withComponentInputBinding() 
// this is better than using ActivatedRoute and observables as it will fetch the data before loading the component and also will not have to worry about unsubscribing from the observable

//now for dynamic titilr , no need to define type for the parameters as it will be inferred automatically by Resolvefn
export const resolveTitle: ResolveFn<string> = (activatedRoute, routerState) => {
  return resolveUserName(activatedRoute, routerState) + "'s Tasks";
}