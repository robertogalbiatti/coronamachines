import { Component } from '@angular/core';
import { LanguageSelectorComponent } from '../language-selector/language-selector.component';

@Component({
  selector: 'app-utility-navigation',
  standalone: true,
  imports: [LanguageSelectorComponent],
  templateUrl: './utility-navigation.component.html',
  styleUrl: './utility-navigation.component.scss',
})
export class UtilityNavigationComponent {}
