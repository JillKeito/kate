import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
    email: string = '';
  password: string = '';
  showPassword: boolean = false;
 
  constructor(private router: Router) { }
   login(){
    this.router.navigate(['/dashboard']); 
  }
}