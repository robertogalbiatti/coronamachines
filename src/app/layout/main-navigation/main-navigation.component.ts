import { Component } from '@angular/core';
import { MegaMenuComponent } from '../mega-menu/mega-menu.component';

@Component({
  selector: 'app-main-navigation',
  standalone: true,
  imports: [MegaMenuComponent],
  templateUrl: './main-navigation.component.html',
  styleUrl: './main-navigation.component.scss',
})
export class MainNavigationComponent {}
