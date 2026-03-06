import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ExercisepagePage } from './exercisepage.page';

const routes: Routes = [
  {
    path: '',
    component: ExercisepagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExercisepagePageRoutingModule {}
