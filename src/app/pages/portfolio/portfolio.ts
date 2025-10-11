import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../../services/user.service';
import { SkillsService } from '../../services/skills.service';
import { ProjectsService } from '../../services/projects.service';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss'
})
export class Portfolio implements OnInit {
  user: any;
  skills: any[] = [];
  projects: any[] = [];
  loading = false;
  errorMessage = '';

  private apiUrl = 'http://127.0.0.1:8000/portfolio'; // base do backend

  // 🆕 variáveis novas
  isPublic = false;
  publicLink = '';

  constructor(
    private userService: UserService,
    private skillsService: SkillsService,
    private projectsService: ProjectsService,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.loadPortfolio();
  }

  loadPortfolio() {
    this.loading = true;
    Promise.all([
      this.userService.getUserProfile().toPromise(),
      this.skillsService.getSkills().toPromise(),
      this.projectsService.getProjects().toPromise()
    ])
      .then(([user, skills, projects]) => {
        this.user = user;
        this.skills = skills || [];
        this.projects = projects || [];
      })
      .catch(() => {
        this.errorMessage = 'Erro ao carregar dados do portfólio.';
      })
      .finally(() => {
        this.loading = false;
      });
  }

  // 🔹 Gerar PDF autenticado
  generatePDF() {
    this.http.get(`${this.apiUrl}/pdf`, { responseType: 'blob' }).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'curriculo_devlink.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('Erro ao gerar PDF:', err);
        alert('Erro ao gerar o PDF.');
      }
    });
  }

  // 🔹 Exibir HTML autenticado
  viewHTML() {
    this.http.get(`${this.apiUrl}/html`, { responseType: 'text' }).subscribe({
      next: (html) => {
        const win = window.open('', '_blank');
        if (win) {
          win.document.open();
          win.document.write(html);
          win.document.close();
        }
      },
      error: (err) => {
        console.error('Erro ao abrir portfólio HTML:', err);
        alert('Erro ao abrir o portfólio.');
      }
    });
  }

  // 🆕 NOVO: alternar entre público/privado
  togglePublicPortfolio() {
    this.http.post(`${this.apiUrl}/public/toggle`, {}, { responseType: 'json' })
      .subscribe({
        next: (res: any) => {
          this.isPublic = res.is_public;
          this.publicLink = res.public_link || '';
          alert(res.message);
        },
        error: (err) => {
          console.error('Erro ao alterar visibilidade:', err);
          alert('Erro ao atualizar visibilidade.');
        }
      });
  }

  // 🆕 NOVO: copiar link público
  copyLink() {
    if (!this.publicLink) return;
    navigator.clipboard.writeText(this.publicLink);
    alert('Link copiado para a área de transferência!');
  }
}
