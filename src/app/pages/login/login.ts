import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.loading = true;
    this.errorMessage = '';

    this.authService.login({ email: this.email, password: this.password })
      .subscribe({
        next: (res: any) => {
          this.loading = false;

          if (res.access_token) {
            this.authService.saveToken(res.access_token);
            this.router.navigate(['/dashboard']); // vai pro dashboard após login
          } else {
            this.errorMessage = res.error || 'Falha no login';
          }
        },
        error: (err) => {
          this.loading = false;
          this.errorMessage = err.error?.detail || 'Erro no login';
        }
      });
  }
}
