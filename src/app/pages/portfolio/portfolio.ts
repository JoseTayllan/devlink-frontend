import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ necessário para *ngFor e diretivas

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],  // ✅ adiciona suporte ao *ngFor
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss'
})
export class Portfolio {
  // Dados fake para teste
  user = {
    name: 'Neymar Jr',
    role: 'Fullstack Developer',
    bio: 'Apaixonado por tecnologia e criação de sistemas inteligentes.'
  };

  skills = ['Python', 'FastAPI', 'Angular', 'PostgreSQL', 'Docker'];

  projects = [
    {
      title: 'DevLink',
      description: 'Gerador de currículos e portfólios automáticos.',
      link: '#'
    },
    {
      title: 'PyFinance',
      description: 'App para controle financeiro com gráficos e relatórios.',
      link: '#'
    }
  ];
}
