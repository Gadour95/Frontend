import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommentProduct } from 'src/app/models/comment-product';
import { CommentProductService } from 'src/app/services/comment-product.service';

@Component({
  selector: 'app-comment-product',
  templateUrl: './comment-product.component.html',
  styleUrls: ['./comment-product.component.css']
})
export class CommentProductComponent {
  comment: CommentProduct = new CommentProduct();

  constructor(private commentService: CommentProductService, private router: Router, private route: ActivatedRoute) { }
  ngOnInit(): void {
    this.comment = new CommentProduct();
    this.comment = new CommentProduct();
    this.comment.productId = Number(this.route.snapshot.paramMap.get('id'));
  }

  saveComment(): void {
    this.commentService.addComment(this.comment).subscribe({
      next: data => {
        console.log('Comment added successfully.');
        this.router.navigate(['/comments']);
      },
      error: err => console.log('Error adding comment.')

    })

  }



}
