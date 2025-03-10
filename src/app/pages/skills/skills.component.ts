import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

interface Skill {
  name: string;
  percentage: number;
  icon: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  skills: Skill[] = [
    {
      name: 'HTML / CSS',
      percentage: 90,
      icon: 'fab fa-html5'
    },
    {
      name: 'Javascript / jQuery',
      percentage: 95,
      icon: 'fab fa-js'
    },
    {
      name: 'PHP',
      percentage: 70,
      icon: 'fab fa-php'
    },
    {
      name: 'Responsive Design',
      percentage: 80,
      icon: 'fas fa-mobile-alt'
    },
    {
      name: 'WordPress / CMS',
      percentage: 85,
      icon: 'fab fa-wordpress'
    },
    {
      name: 'Testing / Debugging',
      percentage: 75,
      icon: 'fas fa-bug'
    }
  ];
}
