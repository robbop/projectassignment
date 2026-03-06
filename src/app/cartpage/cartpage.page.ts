import { Component, OnInit } from '@angular/core';
import { Staticlistservice } from 'src/app/DatabaseFolder/staticlistservice';

@Component({
  selector: 'app-cartpage',
  templateUrl: './cartpage.page.html',
  styleUrls: ['./cartpage.page.scss'],
  standalone : false
})
export class CartpagePage implements OnInit {


    GrandTotal : number =0;
    cartlist: { 
      Id : number ,
      ProductName: string,
      ProductPrice: number,
      productImage : string,
      IsFav : boolean,
      ProductDescription : string,
      BackgroundColor: string,
      Quantity : number,
      IngredientList : {IngredientImage:string , IngredientName : string}[]
    }[] = []
    

    //当这个page 从coding generate 出来的时候
    constructor(private database :Staticlistservice) 
    { 
    this.GrandTotal = this.cartlist.map(x=>x.ProductPrice).reduce((a,b) => a + b ,0);
    }

    ionViewWillEnter()
    {
        this.cartlist = this.database.GetCartList();
    }



    minusQty(productId: any){
      //alert(productId)

      let item =  this.cartlist.find(x=> x.Id === productId)!;
      item.Quantity--;

      if(item.Quantity == 0){
        this.cartlist =  this.cartlist.filter(x=>x.Id !== productId)
      }

    }
     plusQty(productId: any){
     
      let item =  this.cartlist.find(x=> x.Id === productId)!;
      item.Quantity++;
     }


  ngOnInit() {
  }

    //当用户 进入这个page 时候
 

}
