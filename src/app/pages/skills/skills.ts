import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SkillsService } from '../../services/skills.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills implements OnInit {
  skills: any[] = [];
  newSkill = '';
  newLevel = '';
  loading = false;
  errorMessage = '';

  constructor(private skillsService: SkillsService) {}

  ngOnInit() {
    this.loadSkills();
  }

  loadSkills() {
    this.loading = true;
    this.skillsService.getSkills().subscribe({
      next: (res) => {
        this.skills = res;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.detail || 'Erro ao carregar skills';
      }
    });
  }

  addSkill() {
    if (!this.newSkill) return;

    const data = { name: this.newSkill, level: this.newLevel || 'Não informado' };

    this.skillsService.addSkill(data).subscribe({
      next: (res) => {
        this.skills.push(res);
        this.newSkill = '';
        this.newLevel = '';
      },
      error: (err) => {
        this.errorMessage = err.error?.detail || 'Erro ao adicionar skill';
      }
    });
  }

  deleteSkill(id: number) {
    if (!confirm('Tem certeza que deseja remover esta skill?')) return;

    this.skillsService.deleteSkill(id).subscribe({
      next: () => {
        this.skills = this.skills.filter(s => s.id !== id);
      },
      error: (err) => {
        this.errorMessage = err.error?.detail || 'Erro ao remover skill';
      }
    });
  }
}
