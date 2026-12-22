import { Component } from '@angular/core';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  templateUrl: './language-selector.component.html',
  styleUrl: './language-selector.component.scss',
})
export class LanguageSelectorComponent {
  selectedLanguage = 'PT-BR';
  isOpen = false;

  toggleDropdown(): void {
    this.isOpen = !this.isOpen;
  }

  selectLanguage(language: string): void {
    this.selectedLanguage = language;
    this.isOpen = false;
  }
}
