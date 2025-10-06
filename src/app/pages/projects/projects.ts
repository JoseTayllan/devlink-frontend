import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  projects = [
    { title: 'DevLink', description: 'Gerador de currículos e portfólios', link: '#' },
    { title: 'PyFinance', description: 'App de controle financeiro', link: '#' }
  ];

  newProject = { title: '', description: '', link: '' };

  addProject() {
    if (this.newProject.title && this.newProject.description) {
      this.projects.push({ ...this.newProject });
      this.newProject = { title: '', description: '', link: '' };
    }
  }

  removeProject(project: any) {
    this.projects = this.projects.filter(p => p !== project);
  }
}
