import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CheckweatherwarningpagePage } from './checkweatherwarningpage.page';

const routes: Routes = [
  {
    path: '',
    component: CheckweatherwarningpagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CheckweatherwarningpagePageRoutingModule {}
