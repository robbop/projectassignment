import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CheckweathermainpagePageRoutingModule } from './checkweathermainpage-routing.module';

import { CheckweathermainpagePage } from './checkweathermainpage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CheckweathermainpagePageRoutingModule
  ],
  declarations: [CheckweathermainpagePage]
})
export class CheckweathermainpagePageModule {}
