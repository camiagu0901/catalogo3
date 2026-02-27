import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.scss']
})
export class ProductFormComponent {

  name: string = '';
  price: number = 0;

  @Output() productCreated = new EventEmitter<Product>();
  @Input() products: Product[] = [];

  addProduct() {
    if (!this.name || this.price <= 0) return;


    const newProduct: Product = {
      id: Date.now(),
      name: this.name,
      price: this.price
    };
    this.products.push(newProduct);
    console.log(this.products.length);
    this.productCreated.emit(newProduct);

    this.name = '';
    this.price = 0;
  }
}