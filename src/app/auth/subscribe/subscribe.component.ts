import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Subscribe } from 'src/app/models/subscribe';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-subscribe',
  templateUrl: './subscribe.component.html',
  styleUrls: ['./subscribe.component.css']
})
export class SubscribeComponent {
  s: Subscribe = new Subscribe();

  constructor(private auth: AuthService, private router: Router) { }

  ngOnInit() {
    this.s = new Subscribe();
  }

  subscribe(): void {
    this.auth.subscribe(this.s).subscribe({
      next: data => {
        console.log('user registred.'),
          this.router.navigate(['/login']);
      },
      error: err => console.log('error while registring : ' + err)
    })
  }


}
