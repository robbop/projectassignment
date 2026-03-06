import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CurrencycheckerpagePageRoutingModule } from './currencycheckerpage-routing.module';

import { CurrencycheckerpagePage } from './currencycheckerpage.page';

import { Apiservice } from 'src/app/services/apiservice'; //1
import { HttpClientModule } from '@angular/common/http'; //2

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CurrencycheckerpagePageRoutingModule,
    HttpClientModule //3
  ],
  declarations: [CurrencycheckerpagePage],
    providers :[Apiservice] //4
})
export class CurrencycheckerpagePageModule {}
