import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SearchStatePagePage } from './search-state-page.page';

const routes: Routes = [
  {
    path: '',
    component: SearchStatePagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SearchStatePagePageRoutingModule {}
