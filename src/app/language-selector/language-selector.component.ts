import { Component } from '@angular/core';
import { TranslocoService } from '@ngneat/transloco';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  imports: [CommonModule], // Necesario para [disabled]
  template: `
    <div class="d-flex p-2 gap-2 justify-content-center" >
      <button type="button" class="btn btn-success" (click)="changeLanguage('es')" [disabled]="isCurrentLang('es')">Español</button>
      <button type="button" class="btn btn-dark" (click)="changeLanguage('en')" [disabled]="isCurrentLang('en')">English</button>
    </div>
  `
})
export class LanguageSelectorComponent {
  constructor(private translocoService: TranslocoService) { }
  changeLanguage(lang: string): void {
    this.translocoService.setActiveLang(lang);
  }

  isCurrentLang(lang: string): boolean {
    return this.translocoService.getActiveLang() === lang;
  }
}