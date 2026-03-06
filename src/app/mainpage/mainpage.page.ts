import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Staticlistservice } from 'src/app/DatabaseFolder/staticlistservice';


@Component({
  selector: 'app-mainpage',
  templateUrl: './mainpage.page.html',
  styleUrls: ['./mainpage.page.scss'],
  standalone :false
})
export class MainpagePage implements OnInit {

  productlist : any;
  constructor(private route : Router , private database :Staticlistservice ) { 
    this.productlist = database.GetProductList();
  }

  HorizontalListitem: { 
      Id : number ,
      Text : string,
      Color:string,
      borderradius : number
    }[] = [
      {Id : 1, Text : "Test BTN" , Color : "Red" , borderradius : 10} ,
      {Id : 2, Text : "Test BTN2", Color : "Green" , borderradius : 20},
      {Id : 2, Text : "Test BTN2", Color : "Yellow" , borderradius : 50},
      {Id : 2, Text : "Test BTN2", Color : "Blue" , borderradius : 15},
      {Id : 2, Text : "Test BTN2", Color : "Gold" , borderradius : 25}
    ]

  ngOnInit() {
  }

  LinkToSecondPage(){
    
         this.route.navigate(['/exercisepage',{PassId : 777 }]);

  }

  LinktoProductDetail(id:number)
  {
    //let item =  this.database.ProductList.find(x=> x.Id === id)!;

     this.route.navigate(['/productdetailpage',{productId : id}]);
    //alert(item.ProductName)
  }
}
