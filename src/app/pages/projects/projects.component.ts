import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demoLink: string;
  githubLink: string;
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
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with cart and payment integration.',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800',
      technologies: ['Angular', 'Node.js', 'MongoDB'],
      demoLink: 'https://demo.example.com',
      githubLink: 'https://github.com/example/project'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates.',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800',
      technologies: ['React', 'Firebase', 'Material-UI'],
      demoLink: 'https://demo.example.com',
      githubLink: 'https://github.com/example/project'
    },
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with cart and payment integration.',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800',
      technologies: ['Angular', 'Node.js', 'MongoDB'],
      demoLink: 'https://demo.example.com',
      githubLink: 'https://github.com/example/project'
    }
  ];

  openLink(url: string): void {
    window.open(url, '_blank');
  }
}