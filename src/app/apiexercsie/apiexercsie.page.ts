import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../services/apiservice';


@Component({
  selector: 'app-apiexercsie',
  templateUrl: './apiexercsie.page.html',
  styleUrls: ['./apiexercsie.page.scss'],
  standalone : false
})
export class ApiexercsiePage implements OnInit {

  data : any;
  constructor(private apiService: Apiservice) {}

  ngOnInit() {

     this.apiService.getData().subscribe(
      (response) => {
        this.data = response;
        console.log(response)
      },
      (error) =>{
        console.log("API Call Failed")
      }
    )


  }

}
