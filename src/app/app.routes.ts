import { Component } from '@angular/core';
import { RedirectCommand, Routes } from '@angular/router';

import { Notfound } from './notfound/notfound';


import { Register } from './component/register/register';
import { Dashboard } from './component/dashboard/dashboard';
import { Login } from './component/login/login';
import { Cart } from './component/cart/cart';
import { Logout } from './logout/logout';
import { Datuser } from './service/datuser/datuser';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'register',
        pathMatch: 'full'
    },
{
    path:'register',
    component:Register
},
{
path:'login',
component:Login
},
{
path:'dashboard',
component:Dashboard
},
{
    path:'cart',
    component:Cart,
},
{
    path:'logout',
    component:Logout
},
{
    path:'datuser',
    component:Datuser
},
    {
        path: '**',
        component: Notfound
    }
];
