import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkweathermainpage',
  templateUrl: './checkweathermainpage.page.html',
  styleUrls: ['./checkweathermainpage.page.scss'],
  standalone : false
})
export class CheckweathermainpagePage implements OnInit {

  constructor(private route : Router ) {}

  SearchState(){
   this.route.navigate(['/search-state-page']);
  }

  CheckWarningPage(){

    this.route.navigate(['/checkweatherwarningpage']);
  }
  ngOnInit() {

 
    
  }

}
