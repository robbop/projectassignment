import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ApiexercsiePageRoutingModule } from './apiexercsie-routing.module';

import { ApiexercsiePage } from './apiexercsie.page';

import { Apiservice } from '../services/apiservice'; //1
import { HttpClientModule } from '@angular/common/http'; //2

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ApiexercsiePageRoutingModule,
    HttpClientModule //3
  ],
  declarations: [ApiexercsiePage],
  providers :[Apiservice] //4
})
export class ApiexercsiePageModule {}
