import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss'
})
export class Settings {
  user = {
    name: 'Neymar Jr',
    email: 'neymar@devlink.com',
    password: '123456'
  };

  save() {
    console.log('Alterações salvas:', this.user);
  }

  logout() {
    console.log('Usuário deslogado');
  }
}
