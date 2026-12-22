import { Component } from '@angular/core';
import { UtilityNavigationComponent } from '../utility-navigation/utility-navigation.component';
import { MainNavigationComponent } from '../main-navigation/main-navigation.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [UtilityNavigationComponent, MainNavigationComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {}
