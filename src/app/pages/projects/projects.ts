import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectsService } from '../../services/projects.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects implements OnInit {
  projects: any[] = [];
  newTitle = '';
  newDescription = '';
  newLink = '';
  loading = false;
  errorMessage = '';

  constructor(private projectsService: ProjectsService) {}

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.loading = true;
    this.projectsService.getProjects().subscribe({
      next: (res) => {
        this.projects = res;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.detail || 'Erro ao carregar projetos';
      }
    });
  }

  addProject() {
    if (!this.newTitle) return;

    const data = {
      title: this.newTitle,
      description: this.newDescription,
      link: this.newLink
    };

    this.projectsService.addProject(data).subscribe({
      next: (res) => {
        this.projects.push(res);
        this.newTitle = '';
        this.newDescription = '';
        this.newLink = '';
      },
      error: (err) => {
        this.errorMessage = err.error?.detail || 'Erro ao adicionar projeto';
      }
    });
  }

  deleteProject(id: number) {
    if (!confirm('Tem certeza que deseja remover este projeto?')) return;

    this.projectsService.deleteProject(id).subscribe({
      next: () => {
        this.projects = this.projects.filter(p => p.id !== id);
      },
      error: (err) => {
        this.errorMessage = err.error?.detail || 'Erro ao remover projeto';
      }
    });
  }
}
