import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { Form } from '../form/form';

@Component({
  selector: 'app-product',
  imports: [Form],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent implements OnInit {
  products: Product[] = []

  productSelected: Product = new Product()

  constructor(private service: ProductService) { }

  ngOnInit(): void {
    this.service.findAll().subscribe(products => this.products = products)
  }

  addProduct(product: Product) {

    if (product.id > 0) {
      this.service.update(product).subscribe(productUpdated => {
        this.products = this.products.map(prod => {
          if (prod.id == product.id) {
            return {... productUpdated}
          } 
          return prod
        })
      })
    } else {
      this.service.create(product).subscribe(productNew => {
        // this.products.push(productNew)
        this.products = [...this.products, { ...productNew}]
      })
    }
    this.productSelected = new Product()
  }

  onUpdateProduct(productRow: Product) {
    this.productSelected = {...productRow}
  }

  onRemoveProduct(id: number) {
    this.service.remove(id).subscribe(() => {
      this.products = this.products.filter(product => product.id != id)
    })
  }
}
