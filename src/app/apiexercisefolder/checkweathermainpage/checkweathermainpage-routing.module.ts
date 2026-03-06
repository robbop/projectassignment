import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CheckweathermainpagePage } from './checkweathermainpage.page';

const routes: Routes = [
  {
    path: '',
    component: CheckweathermainpagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CheckweathermainpagePageRoutingModule {}
