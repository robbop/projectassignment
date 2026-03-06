import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ApiexercsiePage } from './apiexercsie.page';

const routes: Routes = [
  {
    path: '',
    component: ApiexercsiePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ApiexercsiePageRoutingModule {}
