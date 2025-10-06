import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SkillsService } from '../../services/skills.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  skillsCount = 0;
  projectsCount = 0;
  portfolioUpdated = '01/10/2025'; // 🔹 depois pode vir do backend

  constructor(
    private router: Router,
    private skillsService: SkillsService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    // 🔹 Exemplo: pegar skills reais
    this.skillsService.getSkills().subscribe((skills) => {
      this.skillsCount = skills.length;
    });

    // 🔹 Por enquanto simular projetos
    this.projectsCount = 2;
  }

  goTo(path: string) {
    this.router.navigate([`/${path}`]);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
