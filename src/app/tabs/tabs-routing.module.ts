import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children:[
      {path : 'mainpage',
       loadChildren : () => import('../mainpage/mainpage.module').then(m=> m.MainpagePageModule),
      },
      {path : 'cartbutton',
       loadChildren : () => import('../cartpage/cartpage.module').then(m=> m.CartpagePageModule),
      },
      {
        path:"",
        redirectTo: "/tabs/mainpage",
        pathMatch : "full"
      }
      
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
