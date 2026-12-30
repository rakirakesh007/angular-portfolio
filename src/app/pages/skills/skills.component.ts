import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

interface Skill {
  name: string;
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
    { name: 'Angular', icon: 'fab fa-angular' },
    { name: 'TypeScript / JavaScript', icon: 'fab fa-js' },
    { name: 'HTML / CSS', icon: 'fab fa-html5' },
    { name: 'RxJS', icon: 'fas fa-code-branch' },
    { name: 'Angular Material', icon: 'fas fa-layer-group' },
    { name: 'Responsive Design', icon: 'fas fa-mobile-alt' }
  ];
}
