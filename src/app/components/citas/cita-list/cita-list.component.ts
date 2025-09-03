import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Cita } from '../../../shared/models/cita';
import { CitaCardComponent } from "../cita-card/cita-card.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cita-list',
  standalone: true,
  imports: [CommonModule, CitaCardComponent],
  templateUrl: './cita-list.component.html',
  styleUrl: './cita-list.component.scss'
})
export class CitaListComponent {
 @Input() citas: Cita[] = [];
  @Output() verDetalles = new EventEmitter<Cita>();
  @Output() editarCita = new EventEmitter<Cita>();
}
