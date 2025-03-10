import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024,
};

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  position: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
})
export class TestimonialsComponent implements OnInit {
  isMobile: boolean = false;
  cardsToShow = 3;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    this.checkScreenSize();
    if (isPlatformBrowser(this.platformId)) {
      window.addEventListener('resize', () => this.checkScreenSize());
    }
  }

  private checkScreenSize() {
    if (isPlatformBrowser(this.platformId)) {
      const width = window.innerWidth;
      if (width <= BREAKPOINTS.MOBILE) {
        this.isMobile = true;
        this.cardsToShow = 1;
      } else if (width <= BREAKPOINTS.TABLET) {
        this.isMobile = false;
        this.cardsToShow = 2;
      } else {
        this.isMobile = false;
        this.cardsToShow = 3;
      }
      this.updateVisibleTestimonials();
    }
  }

  currentIndex = 0;
  readonly testimonials: Testimonial[] = [
    {
      id: 1,
      quote:
        'Working with this developer was an exceptional experience. Their technical expertise and attention to detail resulted in a product that exceeded our expectations.',
      author: 'Sarah Mitchell',
      position: 'Product Manager',
    },
    {
      id: 2,
      quote:
        'Incredible problem-solving skills and excellent communication throughout the project. Delivered everything on time and with outstanding quality.',
      author: 'Michael Chen',
      position: 'Tech Lead',
    },
    {
      id: 3,
      quote:
        'A true professional who brings both technical excellence and creative solutions to the table. Would definitely work with them again.',
      author: 'Emma Rodriguez',
      position: 'Startup Founder',
    },
  ];

  get visibleTestimonials(): Testimonial[] {
    return Array.from(
      { length: this.cardsToShow },
      (_, i) =>
        this.testimonials[(this.currentIndex + i) % this.testimonials.length]
    );
  }

  get indicatorArray(): number[] {
    return Array(Math.ceil(this.testimonials.length / this.cardsToShow));
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.testimonials.length;
  }

  previousSlide(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.testimonials.length) %
      this.testimonials.length;
  }

  goToSlide(index: number) {
    this.currentIndex = index;
    // Update visible testimonials
    this.updateVisibleTestimonials();
  }

  updateVisibleTestimonials(): void {
    if (isPlatformBrowser(this.platformId)) {
      const width = window.innerWidth;
      if (width <= BREAKPOINTS.MOBILE) {
        this.cardsToShow = 1;
      } else if (width <= BREAKPOINTS.TABLET) {
        this.cardsToShow = 2;
      } else {
        this.cardsToShow = 3;
      }
    }
  }
}
