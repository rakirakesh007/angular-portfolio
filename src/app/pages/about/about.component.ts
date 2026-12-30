import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';

interface PersonalInfo {
  label: string;
  value: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly personalInfo: PersonalInfo[] = [
    { label: 'Name', value: 'Rakesh Kumar' },
    { label: 'Job', value: 'Frontend Developer' },
    { label: 'From', value: 'India' }
  ];
}
