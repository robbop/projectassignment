import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CurrencycheckerpagePage } from './currencycheckerpage.page';

const routes: Routes = [
  {
    path: '',
    component: CurrencycheckerpagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CurrencycheckerpagePageRoutingModule {}
