import { Component, OnInit } from '@angular/core';
import { Staticlistservice } from 'src/app/DatabaseFolder/staticlistservice';

@Component({
  selector: 'app-exercisepage',
  templateUrl: './exercisepage.page.html',
  styleUrls: ['./exercisepage.page.scss'],
  standalone : false
})
export class ExercisepagePage implements OnInit {

  constructor(private database :Staticlistservice  ) {

    let mystaticlist =  database.getdata();
    console.log(mystaticlist)

   }


  ngOnInit() {
  }

}
