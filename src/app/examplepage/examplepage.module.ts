import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExamplepagePageRoutingModule } from './examplepage-routing.module';

import { ExamplepagePage } from './examplepage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExamplepagePageRoutingModule
  ],
  declarations: [ExamplepagePage]
})
export class ExamplepagePageModule {}
