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
  private readonly CV_FILENAME = 'Rakesh_Kumar_CV.pdf';
  private readonly CV_PATH = `assets/${this.CV_FILENAME}`;

  readonly personalInfo: PersonalInfo[] = [
    { label: 'Name', value: 'Rakesh Kumar' },
    { label: 'Email', value: 'abc.com' },
    { label: 'Age', value: '25 Years' },
    { label: 'Phone', value: '+123 456-789-000' },
    { label: 'Job', value: 'Freelancer' },
    { label: 'From', value: 'New York' }
  ];

  downloadCv(): void {
    const link = document.createElement('a');
    link.href = this.CV_PATH;
    link.download = this.CV_FILENAME;
    
    try {
      document.body.appendChild(link);
      link.click();
    } finally {
      document.body.removeChild(link);
    }
  }
}
