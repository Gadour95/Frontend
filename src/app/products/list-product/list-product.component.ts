import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-project',
  templateUrl: './list-product.component.html',
  styleUrls: ['./list-product.component.css']
})
export class ListProductComponent {
  products: Product[] = [];
  constructor(private productService: ProductService, private router: Router) { }


  ngOnInit() {
    this.loadProduct();
  }

  loadProduct(): void {
    this.productService.getProducts().subscribe({
      next: data => {
        this.products = data,
          console.log('Products loaded.')
      },
      error: err => console.error('Error loading products : ', err)
    });

  }

  deleteProduct(id: number): void {
    Swal.fire({
      title: 'Confirm Deletion',
      text: 'Are you sure you want to delete this product?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.productService.deleteProduct(id).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'The product has been deleted.', 'success');

            this.productService.getProducts().subscribe({
              next: data => {
                this.products = data;
                console.log('Products reloaded after deletion.');
              },
              error: err => console.error('Error reloading products: ', err)
            });
          },
          error: err => {
            console.error('Error deleting product: ', err);
            Swal.fire('Error', 'An error occurred while deleting the product.', 'error');
          }
        });
      }
    });
  }

  updateProduct(id: number): void {
    this.router.navigate(['/update-product', id]);
  }

  commentProduct(id: number): void {
    this.router.navigate(['/comment-product', id]);
  }

}
