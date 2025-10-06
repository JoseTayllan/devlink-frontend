import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'As senhas não conferem';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.register({ name: this.name, email: this.email, password: this.password })
      .subscribe({
        next: (res) => {
          this.loading = false;
          // FastAPI retorna { id, name, email }
          if (res && res.id) {
            this.successMessage = 'Usuário registrado com sucesso!';
            setTimeout(() => this.router.navigate(['/login']), 1500);
          } else {
            this.errorMessage = 'Falha no registro';
          }
        },
        error: (err) => {
          this.loading = false;
          this.errorMessage = err.error?.detail || 'Erro ao registrar usuário';
        }
      });
  }
}
