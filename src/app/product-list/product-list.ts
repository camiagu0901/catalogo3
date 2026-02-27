import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.scss']
})
export class ProductListComponent {

  @Input() products: Product[] = [];
  @Output() deleteProduct = new EventEmitter<number>();

  removeProduct(id: number) {
    console.log('Emitiendo evento de eliminación para el producto con id:', id);
    this.deleteProduct.emit(id);
  }
}