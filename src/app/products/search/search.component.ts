import { Component } from '@angular/core';
import { Product } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  text!: string;
  category!: string;
  products!: Product[];

  constructor(private productService: ProductService) { }

  ngOnInit() {
    this.text = '';
    this.category = '---------';
    this.products = [];
  }

  onSubmit(): void {
    this.productService.searchProduct(this.category, this.text).subscribe({
      next: data => this.products = data,
      error: err => console.log('Error fetching products : ' + err)
    });
  }

  update(id: number) { }
  delete(id: number) { }

}
