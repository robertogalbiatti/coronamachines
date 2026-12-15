import { Component } from '@angular/core';

@Component({
  selector: 'app-mega-menu',
  standalone: true,
  imports: [],
  templateUrl: './mega-menu.component.html',
  styleUrl: './mega-menu.component.scss',
})
export class MegaMenuComponent {
  isOpen = false;
  activeCategory = '';

  toggleMenu(category: string): void {
    if (this.activeCategory === category && this.isOpen) {
      this.closeMenu();
      return;
    }

    this.activeCategory = category;
    this.isOpen = true;
  }

  closeMenu(): void {
    this.isOpen = false;
    this.activeCategory = '';
  }
}
