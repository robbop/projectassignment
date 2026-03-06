import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CurrencyHistoriesPagePageRoutingModule } from './currency-histories-page-routing.module';

import { CurrencyHistoriesPagePage } from './currency-histories-page.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CurrencyHistoriesPagePageRoutingModule
  ],
  declarations: [CurrencyHistoriesPagePage]
})
export class CurrencyHistoriesPagePageModule {}
