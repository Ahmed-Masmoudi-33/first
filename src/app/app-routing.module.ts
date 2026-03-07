import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {MemberFormComponent} from "./member-form/member-form.component";
import {MemberComponent} from "./member/member.component";
import {DashboardComponent} from "./dashboard/dashboard.component";
import {ToolsComponent} from "./tools/tools.component";
import {ArticlesComponent} from "./articles/articles.component";
import {EventsComponent} from "./events/events.component";
//correspendanece entre le path et le composant
const routes: Routes = [
  {
    path: 'create',
    component:MemberFormComponent
  },
  {
    path: '',
    component: MemberComponent,
  },
  {
    path: ':id/edit',
    component: MemberFormComponent,
  },
  {
    path:'dashboard',
    component : DashboardComponent,
  },
  {
    path:'member',
    component : MemberComponent,
  },
  {
    path:'tools',
    component : ToolsComponent,
  },
  {
    path:'articles',
    component : ArticlesComponent,
  },
  {
    path:'events',
    component : EventsComponent,
  },
  {
    path: '**',
    component: MemberComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
