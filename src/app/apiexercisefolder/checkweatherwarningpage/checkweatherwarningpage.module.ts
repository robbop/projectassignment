import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CheckweatherwarningpagePageRoutingModule } from './checkweatherwarningpage-routing.module';

import { CheckweatherwarningpagePage } from './checkweatherwarningpage.page';

import { Apiservice } from 'src/app/services/apiservice'; //1
import { HttpClientModule } from '@angular/common/http'; //2

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CheckweatherwarningpagePageRoutingModule,
    HttpClientModule //3
  ],
  declarations: [CheckweatherwarningpagePage],
  providers :[Apiservice] //4
})
export class CheckweatherwarningpagePageModule {}
