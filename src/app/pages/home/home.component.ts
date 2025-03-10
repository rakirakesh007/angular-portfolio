import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutComponent } from '../about/about.component';
import { SkillsComponent } from '../skills/skills.component';
import { ServicesComponent } from '../services/services.component';
import { ProjectsComponent } from '../projects/projects.component';
import { TestimonialsComponent } from '../testimonials/testimonials.component';
import { ContactComponent } from '../contact/contact.component';

interface StatItem {
  value: string;
  label: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    AboutComponent,
    SkillsComponent,
    ServicesComponent,
    ProjectsComponent,
    TestimonialsComponent,
    ContactComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  // Professional stats data
  readonly stats: StatItem[] = [
    { value: '3+', label: 'Years of Experience' },
    { value: '4+', label: 'Programming Languages' },
    { value: '150+', label: 'Completed Projects' }
  ];

  // Professional details
  readonly profession = 'UI/UX Designer';
  readonly description = `I am a "UI/UX Designer" with 5 years of experience. 
    In a Personal Portfolio website, this part attracts your prospective clients most.`;

  ngOnInit(): void {
    // Initialize any necessary data or services
  }

  hireMe(): void {
  alert('clicked')    
    window.open('https://www.linkedin.com/in/your-profile', '_blank');
  }
}
