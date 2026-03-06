import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class Staticlistservice {





  

  constructor() {
  }
  list = [
    { id: 1, name: 'Item A' },
    { id: 2, name: 'Item B' },
    { id: 3, name: 'Item C' }
  ];

  ProductList: { 
      Id : number ,
      ProductName: string,
      ProductPrice: number,
      productImage : string,
      IsFav : boolean,
      ProductDescription : string,
      BackgroundColor: string,
      IngredientList : {IngredientImage:string , IngredientName : string}[]
    }[] = [
      {
        Id: 1,
        ProductName: "Ramen",
        ProductPrice: 12.99,
        productImage: "/assets/FoodImage.png",
        IsFav: false,
        ProductDescription: "Very famous cuisine around the world",
        BackgroundColor: "#5190f5",
        IngredientList: [{ IngredientImage: "Sausage.png", IngredientName: "Sausage" }]
      },
    {
        Id: 2,
        ProductName: "Roti",
        ProductPrice: 14.99,
        productImage: "/assets/FoodImage.png",
        IsFav: false,
        ProductDescription: "Very famous cuisine around the world",
        BackgroundColor: "#ff52f1",
        IngredientList: [{ IngredientImage: "Sausage.png", IngredientName: "Sausage" }]
      }]



      CartList: { 
      Id : number ,
      ProductName: string,
      ProductPrice: number,
      productImage : string,
      IsFav : boolean,
      ProductDescription : string,
      BackgroundColor: string,
      Quantity : number,
      IngredientList : {IngredientImage:string , IngredientName : string}[]
    }[] = [{
        Id: 2,
        ProductName: "Roti",
        ProductPrice: 14.99,
        productImage: "/assets/FoodImage.png",
        IsFav: false,
        ProductDescription: "Very famous cuisine around the world",
        BackgroundColor: "#ff52f1",
        Quantity: 1,
        IngredientList: [{ IngredientImage: "Sausage.png", IngredientName: "Sausage" }]
      }]

 GetCartList(){
  return this.CartList;
 }

 AddToCart(productId : any , quantity : number)
 {
  let item =  this.ProductList.find(x=> x.Id === productId)!;

  this.CartList.push({
        Id: productId,
        ProductName: item.ProductName,
        ProductPrice: item.ProductPrice,
        productImage: item.productImage,
        IsFav: item.IsFav,
        ProductDescription: item.ProductDescription,
        BackgroundColor: item.BackgroundColor,
        Quantity : quantity,
        IngredientList:item.IngredientList
      })

      alert("Add to cart successful")




 }



GetProductList(){
    return this.ProductList;
}

  getdata(){
    return this.list;
  }









     CurrencyHistories: { 
      Id : number ,
      FromCountry : string,
      ToCountry : string,
      FromAmount : number,
      ToAmount : number,
      Date : string
    }[] = [{Id  : 1 , FromCountry : "USD", ToCountry : "MYR", FromAmount : 0,ToAmount :0 , Date : "2013-11-10"}]

    GetCurrencyHistories(){
       return this.CurrencyHistories;
    }

    CreateCurrencyHistories(
      Id : number ,
      FromCountry : string,
      ToCountry : string,
      FromAmount : number,
      ToAmount : number,
      Date : string)
      {

        this.CurrencyHistories.push({Id: Id ,FromCountry : FromCountry ,ToCountry : ToCountry,
           FromAmount: FromAmount, ToAmount : ToAmount, Date :Date })
      
      }

}






















