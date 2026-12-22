import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { CompanyIntroComponent } from './components/company-intro/company-intro.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, CompanyIntroComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
