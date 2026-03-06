import { Component, OnInit } from '@angular/core';
import { Apiservice } from 'src/app/services/apiservice';

@Component({
  selector: 'app-search-state-page',
  templateUrl: './search-state-page.page.html',
  styleUrls: ['./search-state-page.page.scss'],
  standalone : false
})


export class SearchStatePagePage implements OnInit {

  //mystatelist : any;
  mystatelist: { 
      location: {
            location_id: string
            location_name: string
        }
      date: Date
      morning_forecast: string
      afternoon_forecast: string
      night_forecast: string
      summary_forecast: string
      summary_when: string
      min_temp: number
      max_temp: number
    }[] = []
    



  constructor(private apiService: Apiservice) {
    //this.mystatelist = apiService.getData();
   }

  ngOnInit() {

      this.apiService.getData().subscribe(
      (response) => {
        this.mystatelist = response;
        console.log(response)
      },
      (error) =>{
        console.log("API Call Failed")
      })
  }


  isModalOpen = false;

  selectedStateValue : any;

  getStateWeatherReport(locationname: string, date : Date){
    //alert(locationname +  date)
    this.selectedStateValue =  this.mystatelist.find(x=> x.location.location_name === locationname && x.date == date)!;
    this.isModalOpen = true;

  }

   setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }

}
