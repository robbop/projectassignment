import { Component, OnInit } from '@angular/core';
import { Apiservice } from 'src/app/services/apiservice'; //1

@Component({
  selector: 'app-checkweatherwarningpage',
  templateUrl: './checkweatherwarningpage.page.html',
  styleUrls: ['./checkweatherwarningpage.page.scss'],
  standalone : false
})
export class CheckweatherwarningpagePage implements OnInit {

  


  constructor(private apiService: Apiservice) { //2
   }
   MyWarningList: { 
    warning_issue: {
  issued: string
  title_bm: string
  title_en: string
}
  valid_from: string
  valid_to: string
  heading_en: string
  text_en: string
  instruction_en: any
  heading_bm: string
  text_bm: string
  instruction_bm: any
    }[] = []
  ngOnInit() {

      this.apiService.GetWarningData().subscribe(
      (response) => {
        //this.mystatelist = response;

        this.MyWarningList = response
        console.log(response)
      },
      (error) =>{
        console.log("API Call Failed")
      })
  }

}
