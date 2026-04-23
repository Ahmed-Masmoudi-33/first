import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {MemberFormComponent} from "./member-form/member-form.component";
import {MemberComponent} from "./member/member.component";
import {DashboardComponent} from "./dashboard/dashboard.component";
import {ToolsComponent} from "./tools/tools.component";
import {ArticlesComponent} from "./articles/articles.component";
import {EventsComponent} from "./events/events.component";
import { LoginComponent } from './login/login.component';
import { AuthGuard } from 'src/Services/auth-guard.service';
//correspendanece entre le path et le composant
const routes: Routes = [
  {
    path: 'create',
    component:MemberFormComponent
  },
  {
    path: '',
    component: LoginComponent,
  },

  {
    path: 'login',
    component: LoginComponent,
    
  },
  {
    path: ':id/edit',
    component: MemberFormComponent,
    canActivate: [AuthGuard]

  },
  {
    path:'dashboard',
    component : DashboardComponent,
    canActivate: [AuthGuard]

  },
  {
    path:'member',
    component : MemberComponent,
    canActivate: [AuthGuard]
  },
  {
    path:'tools',
    component : ToolsComponent,
    canActivate: [AuthGuard]

  },
  {
    path:'articles',
    component : ArticlesComponent,
    canActivate: [AuthGuard]

  },
  {
    path:'events',
    component : EventsComponent,
    canActivate: [AuthGuard]

  },
  {
    path: '**',
    component: MemberComponent,

  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
