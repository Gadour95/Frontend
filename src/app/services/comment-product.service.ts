import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CommentProduct } from '../models/comment-product';

@Injectable({
  providedIn: 'root'
})
export class CommentProductService {
  private baseUrl = 'http://localhost:8082/prm';

  constructor(private http: HttpClient) { }

  addComment(comment: CommentProduct): Observable<CommentProduct> {
    return this.http.post<CommentProduct>(this.baseUrl + `/comment-product/create?productId=${comment.productId}&content=${comment.content}`, comment);
  }

}
