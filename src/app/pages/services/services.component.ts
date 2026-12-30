import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

interface Service {
  icon: string;
  name: string;
  description: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  readonly services: Service[] = [
    {
      icon: 'fas fa-bug',
      name: 'Bug Fixes',
      description: 'Fixing console, build, form and routing errors in Angular apps.'
    },
    {
      icon: 'fas fa-code',
      name: 'New Screens',
      description: 'Building pages, forms, tables and dashboards.'
    },
    {
      icon: 'fas fa-mobile-alt',
      name: 'Mobile Layouts',
      description: 'Making your web app work well on small screens.'
    },
    {
      icon: 'fas fa-server',
      name: 'API Integration',
      description: 'Connecting your Angular frontend to your REST API.'
    }
  ];
}
