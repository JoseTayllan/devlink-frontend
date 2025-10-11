import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss'
})
export class Settings implements OnInit {
  user: any = {};
  name = '';
  role = '';
  bio = '';
  photoFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  message = '';

  constructor(private http: HttpClient, private userService: UserService) {}

  ngOnInit() {
    this.userService.getUserProfile().subscribe({
      next: (res) => {
        this.user = res;
        this.name = res.name;
        this.role = res.role;
        this.bio = res.bio;
      }
    });
  }

  onFileSelected(event: any) {
    this.photoFile = event.target.files[0];
    const reader = new FileReader();
    reader.onload = () => (this.previewUrl = reader.result);
    reader.readAsDataURL(this.photoFile as Blob);
  }

  saveChanges() {
    const formData = new FormData();
    formData.append('name', this.name);
    if (this.role) formData.append('role', this.role);
    if (this.bio) formData.append('bio', this.bio);
    if (this.photoFile) formData.append('file', this.photoFile);

    this.http.put('http://127.0.0.1:8000/users/update', formData).subscribe({
      next: (res) => {
        this.message = 'Perfil atualizado com sucesso!';
        this.user = res;
      },
      error: (err) => {
        this.message = 'Erro ao atualizar perfil.';
        console.error(err);
      }
    });
  }
}
