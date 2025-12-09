import { Injectable } from '@angular/core';
import { TokenstorageService } from './tokenstorage.service';
import { HTTP_INTERCEPTORS, HttpHandler, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthinterceptorService {

  TOKEN_HEADER_KEY = 'Authorization';

  constructor(private tokenservice: TokenstorageService) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<any> {

    let authreq = req;

    const token = this.tokenservice.getToken();
    if (token != null) {
      console.log('insert token', token);
      authreq = req.clone({ headers: req.headers.set(this.TOKEN_HEADER_KEY, 'Bearer ' + token) });
    }
    return next.handle(authreq);
  }

}

export const authInterceptorProvider = [
  { provide: HTTP_INTERCEPTORS, useClass: AuthinterceptorService, multi: true }
];
