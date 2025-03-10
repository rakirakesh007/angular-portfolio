import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

interface NavItem {
  id: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterModule, SharedModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {

  menuOpen = false;
  activeSection: string = 'home';
  navItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: 'fa-home' },
    { id: 'about', label: 'About', icon: 'fa-user' },
    { id: 'skills', label: 'Skills', icon: 'fa-brain' },
    { id: 'services', label: 'Services', icon: 'fa-hand-holding-heart' },
    { id: 'projects', label: 'Projects', icon: 'fa-briefcase' },
    { id: 'testimonials', label: 'Testimonials', icon: 'fa-star' },
    { id: 'contact', label: 'Contact', icon: 'fa-envelope' }
  ];
  @HostListener('window:scroll', [])

  onScroll(): void {
    const sections = ['home', 'about', 'skills', 'services', 'projects', 'testimonials', 'contact'];
    let currentSection = 'home';

    for (let section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) { // Adjust offset if needed
          currentSection = section;
        }
      }
    }
    this.activeSection = currentSection;
  }

  isActive(section: string): boolean {
    return this.activeSection === section;
  }

  toggleSidenav() {
    this.menuOpen = !this.menuOpen;
  }

  onNavItemClick(section: string): void {
    this.toggleSidenav();
    // Add any additional click handling logic here
  }

}
