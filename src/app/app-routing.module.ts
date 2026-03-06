import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'tabs',
    pathMatch: 'full'
  },
  {
    path: 'mainpage',
    loadChildren: () => import('./mainpage/mainpage.module').then( m => m.MainpagePageModule)
  },
  {
    path: 'productdetailpage',
    loadChildren: () => import('./productdetailpage/productdetailpage.module').then( m => m.ProductdetailpagePageModule)
  },
  {
    path: 'cartpage',
    loadChildren: () => import('./cartpage/cartpage.module').then( m => m.CartpagePageModule)
  },
  {
    path: 'exercisepage',
    loadChildren: () => import('./exercisepage/exercisepage.module').then( m => m.ExercisepagePageModule)
  },
  {
    path: 'examplepage',
    loadChildren: () => import('./examplepage/examplepage.module').then( m => m.ExamplepagePageModule)
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.module').then( m => m.TabsPageModule)
  },
  {
    path: 'apiexercsie',
    loadChildren: () => import('./apiexercsie/apiexercsie.module').then( m => m.ApiexercsiePageModule)
  },
  {
    path: 'checkweathermainpage',
    loadChildren: () => import('./apiexercisefolder/checkweathermainpage/checkweathermainpage.module').then( m => m.CheckweathermainpagePageModule)
  },
  {
    path: 'checkweatherdetailpage',
    loadChildren: () => import('./apiexercisefolder/checkweatherdetailpage/checkweatherdetailpage.module').then( m => m.CheckweatherdetailpagePageModule)
  },
  {
    path: 'search-state-page',
    loadChildren: () => import('./apiexercisefolder/search-state-page/search-state-page.module').then( m => m.SearchStatePagePageModule)
  },
  {
    path: 'checkweatherwarningpage',
    loadChildren: () => import('./apiexercisefolder/checkweatherwarningpage/checkweatherwarningpage.module').then( m => m.CheckweatherwarningpagePageModule)
  },
  {
    path: 'currencycheckerpage',
    loadChildren: () => import('./apiexercisefolder/currencycheckerpage/currencycheckerpage.module').then( m => m.CurrencycheckerpagePageModule)
  },
  {
    path: 'currency-histories-page',
    loadChildren: () => import('./apiexercisefolder/currency-histories-page/currency-histories-page.module').then( m => m.CurrencyHistoriesPagePageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
