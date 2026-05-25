import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Blogs } from './pages/blogs/blogs';
import { Register } from './accounts/register/register';
import { Login } from './accounts/login/login';
export const routes: Routes = [
    {path:"",component:Home},
    {path:"home",component:Home},
    {path:"blogs",component:Blogs},
    {path:"register",component:Register},
    {path:"login",component:Login}
];
