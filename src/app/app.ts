import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Iproduct } from './model/product.model';
import { products } from './const/product';
import { CurrencyPipe } from '@angular/common';


@Component({
  imports: [FormsModule, CurrencyPipe],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Signals');

quantity = signal(1)

productsArr = signal<Iproduct[]>(products)



selectedProduct = signal<Iproduct | undefined>(undefined)
onChange(){
  this.quantity.update(val => {
    if(val <= 0){
      return 0
    }else{
     return val - 1
    }
  })
}

onSelectProduct(eve: Event){
  let ele = eve.target as HTMLSelectElement
  // console.log(ele.value);
  

  let prod = this.productsArr().find(p => p.id === +ele.value)
  this.selectedProduct.set(prod)
  // console.log(prod);
  
}

total = computed(() => {
  return (this.selectedProduct()?.price || 0) * this.quantity()
})

onIncrease(){
  this.quantity.update(val => val + 1)
}

}
