import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CheckweatherdetailpagePageRoutingModule } from './checkweatherdetailpage-routing.module';

import { CheckweatherdetailpagePage } from './checkweatherdetailpage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CheckweatherdetailpagePageRoutingModule
  ],
  declarations: [CheckweatherdetailpagePage]
})
export class CheckweatherdetailpagePageModule {}
