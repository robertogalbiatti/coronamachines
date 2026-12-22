import { Component, HostListener } from '@angular/core';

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

  readonly menuItems: Record<string, string[]> = {
    'A Empresa': ['Quem somos', 'Nossa estrutura', 'Qualidade'],
    Tecnologia: [
      'O que é tratamento Corona?',
      'Como funciona',
      'Benefícios do tratamento',
    ],
    Soluções: [
      'Tratamento de filmes plásticos',
      'Tratamento de superfícies',
      'Aplicações industriais',
    ],
    Segmentos: [
      'Embalagens flexíveis',
      'Indústria gráfica',
      'Transformação de plásticos',
    ],
    Suporte: ['Suporte técnico', 'Dúvidas frequentes', 'Solicitar orçamento'],
  };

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
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }
}
