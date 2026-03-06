import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CurrencyHistoriesPagePage } from './currency-histories-page.page';

const routes: Routes = [
  {
    path: '',
    component: CurrencyHistoriesPagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CurrencyHistoriesPagePageRoutingModule {}
