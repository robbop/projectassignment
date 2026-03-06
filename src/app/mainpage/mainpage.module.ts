import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MainpagePageRoutingModule } from './mainpage-routing.module';

import { MainpagePage } from './mainpage.page';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'; //1 

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MainpagePageRoutingModule,
    IonicModule, //ion slide ion card, ionlist  ion scroll,
    //SwiperModule
  ],
  declarations: [MainpagePage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] //2
})
export class MainpagePageModule {}
