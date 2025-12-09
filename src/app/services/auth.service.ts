import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Subscribe } from '../models/subscribe';
import { Login } from '../models/login';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8082/prm/api/auth';

  constructor(private http: HttpClient) { }

  subscribe(p: Subscribe): Observable<Subscribe> {
    return this.http.post<Subscribe>(this.baseUrl + '/signup', p);
  }


  login(p: Subscribe): Observable<Login> {
    return this.http.post<Login>(this.baseUrl + '/signin', p);
  }


}
