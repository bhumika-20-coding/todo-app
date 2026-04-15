import { Routes } from '@angular/router';
import { Home } from './home/home';
import{ Todo} from './todo/todo';
import {Login } from './login/login';



export const routes: Routes = [  
  { path: '', component: Home },
  { path: 'home', component: Home },

  { path: 'todo', component: Todo },
  { path: 'login', component: Login }];
