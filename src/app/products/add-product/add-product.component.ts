import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent implements OnInit {
  p: Product = new Product();

  constructor(private productService: ProductService, private router: Router) { }

  ngOnInit(): void {
    this.p = new Product();
  }

  saveProduct(): void {
    this.productService.addProduct(this.p).subscribe({
      next: data => {
        console.log('Product added'),
          this.router.navigate(['/products']);
      },
      error: err => console.log('Error while saving product : ', err)
    });
  }
}
