import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Cita } from '../../../shared/models/cita';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';
import { TranslocoModule } from '@ngneat/transloco';

@Component({
  selector: 'app-cita-card',
  standalone: true,
  imports: [CommonModule,TranslocoModule],
  templateUrl: './cita-card.component.html',
  styleUrl: './cita-card.component.scss'
})
export class CitaCardComponent {
  public authService = inject(AuthService)
  @Input() cita!: Cita;
  @Output() ver = new EventEmitter<void>();
  @Output() editar = new EventEmitter<void>();
}
