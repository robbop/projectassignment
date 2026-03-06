import { Component, OnInit } from '@angular/core';
import { Staticlistservice } from 'src/app/DatabaseFolder/staticlistservice'; //1


@Component({
  selector: 'app-currency-histories-page',
  templateUrl: './currency-histories-page.page.html',
  styleUrls: ['./currency-histories-page.page.scss'],
  standalone : false
})
export class CurrencyHistoriesPagePage implements OnInit {

  CurrencyHistories: { 
      Id : number ,
      FromCountry : string,
      ToCountry : string,
      FromAmount : number,
      ToAmount : number,
      Date : string
    }[] = []


  constructor(private database :Staticlistservice) {
    this.CurrencyHistories = database.GetCurrencyHistories();

   }

  ngOnInit() {
  }

}
