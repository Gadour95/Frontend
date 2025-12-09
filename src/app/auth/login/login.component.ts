import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Login } from 'src/app/models/login';
import { AuthService } from 'src/app/services/auth.service';
import { TokenstorageService } from 'src/app/services/tokenstorage.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  l: Login = new Login();

  constructor(private router: Router, private auth: AuthService, private tokenStorage: TokenstorageService) { }


  ngOnInit() {
    this.l = new Login();
  }


  login(): void {
    this.auth.login(this.l).subscribe({
      next: data => {
        console.log("User logged in", data);

        this.tokenStorage.saveToken(data.token);
        this.tokenStorage.saveUser(data);

        this.router.navigate(['/products']);
      },
      error: err => console.log('Error while login.')
    });
  }



}
