import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SearchStatePagePageRoutingModule } from './search-state-page-routing.module';

import { SearchStatePagePage } from './search-state-page.page';

import { Apiservice } from 'src/app/services/apiservice'; //1
import { HttpClientModule } from '@angular/common/http'; //2

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SearchStatePagePageRoutingModule,
    HttpClientModule //3
  ],
  declarations: [SearchStatePagePage],
  providers :[Apiservice] //4
})
export class SearchStatePagePageModule {}
