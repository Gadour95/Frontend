import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-update-product',
  templateUrl: './update-product.component.html',
  styleUrls: ['./update-product.component.css']
})
export class UpdateProductComponent {

  productId!: number;
  p!: Product;

  constructor(private route: ActivatedRoute, private router: Router, private productService: ProductService) { }

  ngOnInit() {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(this.productId).subscribe({
      next: data => this.p = data,
      error: err => console.log('Error loading products with id:' + this.productId)

    })
  }

  saveProduct(): void {
    this.productService.updateProduct(this.productId, this.p).subscribe({
      next: data => this.router.navigate(['/products']),
      error: err => console.log('Error editing product : ' + err)

    })
  }
}
