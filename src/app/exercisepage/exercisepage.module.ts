import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExercisepagePageRoutingModule } from './exercisepage-routing.module';

import { ExercisepagePage } from './exercisepage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExercisepagePageRoutingModule
  ],
  declarations: [ExercisepagePage]
})
export class ExercisepagePageModule {}
