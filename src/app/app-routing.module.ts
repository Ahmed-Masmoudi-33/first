import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {MemberFormComponent} from "./member-form/member-form.component";
import {MemberComponent} from "./member/member.component";
//correspendanece entre le path et le composant
const routes: Routes = [
  {
    path: 'create',
    component:MemberFormComponent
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
