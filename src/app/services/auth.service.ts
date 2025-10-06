import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://127.0.0.1:8000'; // URL do backend FastAPI
  private tokenKey = 'access_token';

  constructor(private http: HttpClient) {}

  // 🔹 Registro real
  register(data: { name: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, data);
  }

  // 🔹 Login real (FastAPI espera x-www-form-urlencoded)
  login(credentials: { email: string; password: string }): Observable<any> {
    const body = new URLSearchParams();
    body.set('username', credentials.email);
    body.set('password', credentials.password);

    return this.http.post(`${this.apiUrl}/auth/login`, body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }

  // 🔹 Salvar token no localStorage
  saveToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  // 🔹 Pegar token
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // 🔹 Verificar login
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // 🔹 Logout
  logout() {
    localStorage.removeItem(this.tokenKey);
  }
}
