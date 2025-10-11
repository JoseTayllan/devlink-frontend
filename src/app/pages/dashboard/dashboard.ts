import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { SkillsService } from '../../services/skills.service';
import { ProjectsService } from '../../services/projects.service';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  user: any = {};
  skillsCount = 0;
  projectsCount = 0;
  portfolioUpdated = '-';
  loading = false;

  constructor(
    private userService: UserService,
    private skillsService: SkillsService,
    private projectsService: ProjectsService,
    private authService: AuthService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.loading = true;

    Promise.all([
      this.userService.getUserProfile().toPromise(),
      this.skillsService.getSkills().toPromise(),
      this.projectsService.getProjects().toPromise()
    ])
      .then(([user, skills, projects]) => {
        this.user = user;
        this.skillsCount = Array.isArray(skills) ? skills.length : 0;
        this.projectsCount = Array.isArray(projects) ? projects.length : 0;

        const now = new Date();
        this.portfolioUpdated = now.toLocaleDateString('pt-BR') + ' ' + now.toLocaleTimeString('pt-BR');
      })
      .catch((err) => {
        console.error('Erro ao carregar dashboard:', err);
      })
      .finally(() => {
        this.loading = false;
      });
  }

  goTo(path: string) {
    this.router.navigate([`/${path}`]);
  }

  generatePDF() {
    this.http.get('http://127.0.0.1:8000/portfolio/pdf', { responseType: 'blob' })
      .subscribe({
        next: (blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `Curriculo_${this.user.name || 'DevLink'}.pdf`;
          a.click();
          window.URL.revokeObjectURL(url);
        },
        error: (err) => console.error('Erro ao gerar PDF:', err)
      });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
