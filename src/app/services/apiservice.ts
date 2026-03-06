import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http'
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class Apiservice {

  apiURL = "https://api.data.gov.my/weather/forecast/";

  checkwarningAPIURL = "https://api.data.gov.my/weather/warning/"

  checkearthquakeAPIURL = "https://api.data.gov.my/weather/warning/earthquake/"







  constructor(private http: HttpClient) 
  { 
  }
   getData(): Observable<any>{
      return this.http.get<any>(this.apiURL)
   }
    GetWarningData() : Observable<any>{
      return this.http.get<any>(this.checkwarningAPIURL);
    }
    GetEarthquakeData() : Observable<any>{
      return this.http.get<any>(this.checkearthquakeAPIURL);
    }

    GetLatestCurrency(Amount:number | null , FromCountry : string , ToCountry : string): Observable<any>{

      var convertapi = `https://api.apilayer.com/fixer/convert?to=${ToCountry}&from=${FromCountry}&amount=${Amount}&apikey=RiwLGVqKIiWTHfBPeukgxvv1O7khJHEo`
      return this.http.get<any>(convertapi)
    }

  
}
