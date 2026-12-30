import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demoLink?: string;
  githubLink?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  readonly projects: Project[] = [
    {
      title: 'DesiMasalaHub',
      description: 'My business website for selling spices, with search, categories and an English / Hindi switch. Built with AI assistance and still being developed.',
      image: 'projects/desimasalahub.png',
      technologies: ['Angular'],
      demoLink: 'https://packagingapp.onrender.com/customer'
    },
    {
      title: 'RYNSH Fashion',
      description: 'My clothing business website, with product browsing by category and style. Built with AI assistance and still being developed.',
      image: 'projects/rynsh.png',
      technologies: ['Angular'],
      demoLink: 'https://www.rynshfashion.com/'
    },
    {
      title: 'Portfolio Website',
      description: 'This single-page portfolio, built with Angular and Angular Material.',
      image: 'projects/portfolio.png',
      technologies: ['Angular', 'Angular Material', 'SCSS'],
      githubLink: 'https://github.com/rakirakesh007/angular-portfolio'
    }
  ];

  openLink(url: string): void {
    window.open(url, '_blank');
  }
}