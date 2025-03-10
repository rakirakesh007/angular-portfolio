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
      icon: 'fas fa-code',
      name: 'Web Development',
      description: 'Creating responsive and user-friendly websites using modern technologies and best practices.'
    },
    {
      icon: 'fas fa-mobile-alt',
      name: 'App Development',
      description: 'Building native and cross-platform mobile applications for iOS and Android.'
    },
    {
      icon: 'fas fa-paint-brush',
      name: 'UI/UX Design',
      description: 'Designing intuitive and engaging user interfaces with focus on user experience.'
    },
    {
      icon: 'fas fa-server',
      name: 'Backend Development',
      description: 'Developing robust server-side applications and RESTful APIs.'
    }
  ];
}
