import { Component, OnInit } from '@angular/core';
import { Apiservice } from 'src/app/services/apiservice'; 

import { Router } from '@angular/router'; //1

import { Staticlistservice } from 'src/app/DatabaseFolder/staticlistservice'; //1


@Component({
  selector: 'app-currencycheckerpage',
  templateUrl: './currencycheckerpage.page.html',
  styleUrls: ['./currencycheckerpage.page.scss'],
  standalone :false
})
export class CurrencycheckerpagePage implements OnInit {

  constructor(private apiService: Apiservice,private route : Router ,private database :Staticlistservice) //2 
  { 

  }


  amount : number | null = null;
  FROMCountry : string = "";
  TOCountry : string = "";

  MyConvertRateData : {
  success: boolean,
  query: {
  from: string,
  to: string,
  amount: number,
},
  info: {
  timestamp: number,
  rate: number,
},
  date: string,
  result: number,
  }  =  
  
  //data
  
  {success: true,
  query: {
  from: "",
  to: "",
  amount: 0,
},
  info: {
  timestamp: 0,
  rate: 0,
},
  date: "",
  result: 0,
  }


  SelectFromCurrency(event: any){
    this.FROMCountry = event.detail.value;
  }
  SelectToCurrency(event: any){
    this.TOCountry = event.detail.value;
  }
  ShowHistories(){

       this.route.navigate(['/currency-histories-page']);

  }

  convertCurrency(){


     this.apiService.GetLatestCurrency(this.amount,this.FROMCountry,this.TOCountry).subscribe(
      (response) => {

        this.MyConvertRateData = response; //1
        this.database.CreateCurrencyHistories(1,this.FROMCountry,this.TOCountry,
          this.MyConvertRateData.query.amount,this.MyConvertRateData.result
          ,this.MyConvertRateData.date
        )




        console.log(response)
      },
      (error) =>{
        console.log("API Call Failed")
      })

  }
  
  ngOnInit() {

    
  }

}
