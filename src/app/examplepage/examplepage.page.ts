import { Component, OnInit } from '@angular/core';
import { ActivatedRoute , ParamMap , Router } from '@angular/router';
import { Staticlistservice } from 'src/app/DatabaseFolder/staticlistservice';

@Component({
  selector: 'app-examplepage',
  templateUrl: './examplepage.page.html',
  styleUrls: ['./examplepage.page.scss'],
  standalone : false
})
export class ExamplepagePage implements OnInit {

  constructor(private route : Router , private ActiveRoute: ActivatedRoute ,private database :Staticlistservice ) { 

     this.ActiveRoute.paramMap.subscribe((params : ParamMap) =>{
      var filterid =  Number(params.get("PassId"))
      alert(filterid)
     

      database.getdata();
   })
  }

  ngOnInit() {
  }

}
