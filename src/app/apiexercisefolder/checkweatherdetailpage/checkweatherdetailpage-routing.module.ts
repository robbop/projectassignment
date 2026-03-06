import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CheckweatherdetailpagePage } from './checkweatherdetailpage.page';

const routes: Routes = [
  {
    path: '',
    component: CheckweatherdetailpagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CheckweatherdetailpagePageRoutingModule {}
