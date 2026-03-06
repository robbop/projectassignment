import { Component, OnInit } from '@angular/core';
import { ActivatedRoute , ParamMap , Router } from '@angular/router';
import { Staticlistservice } from 'src/app/DatabaseFolder/staticlistservice';

@Component({
  selector: 'app-productdetailpage',
  templateUrl: './productdetailpage.page.html',
  styleUrls: ['./productdetailpage.page.scss'],
  standalone:false
})
export class ProductdetailpagePage implements OnInit {

  displayItem : any;

  filterid: any;
  constructor(private ActiveRoute: ActivatedRoute ,private database :Staticlistservice) {

     this.ActiveRoute.paramMap.subscribe((params : ParamMap) =>{
      
      this.filterid =  Number(params.get("productId"))
      let item =  this.database.ProductList.find(x=> x.Id === this.filterid)!;
      this.displayItem = item;
      
   // alert(filterid)
    
      database.getdata();
   })
   }


   AddtoCart(){
    this.database.AddToCart(this.filterid,1)
    //alert("test")
   }
  ngOnInit() {
  }

}
