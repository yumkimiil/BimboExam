import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Cita } from '../../../shared/models/cita';
import { CommonModule } from '@angular/common';
import { GetPeopleService } from '../../../core/getData/get-people.service';
import { People } from '../../../shared/models/people';
import { Observable } from 'rxjs';
import { UserService } from '../../../core/services/user.service';
import { TranslocoModule } from '@ngneat/transloco';

@Component({
  selector: 'app-cita-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslocoModule],
  templateUrl: './cita-form.component.html',
  styleUrl: './cita-form.component.scss'
})
export class CitaFormComponent {
  @Input() cita: Cita | null = null;
  @Output() guardar = new EventEmitter<Cita>();
  @Output() cerrar = new EventEmitter<void>();
  private getDataService = inject(UserService)
  public users$: Observable<People[]> = this.getDataService.users$;
  citaForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.citaForm = this.fb.group({
      id: [null],
      nombre: ['', Validators.required],
      fotoUrl: [''],
      fecha: [null, Validators.required],
      lugar: ['', Validators.required],
      descripcion: [''],
      estado: ['Pendiente']
    });
  }

  ngOnInit(): void { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cita'] && this.cita) {
      const fechaParaInput = this.cita.fecha ? new Date(this.cita.fecha.getTime() - (this.cita.fecha.getTimezoneOffset() * 60000)).toISOString().slice(0, 16) : '';
      this.citaForm.patchValue({
        ...this.cita,
        fecha: fechaParaInput
      });
    } else {
      this.citaForm.reset({ estado: 'Pendiente' });
    }
  }

  onGuardar(): void {
    if (this.citaForm.valid) {
      const formValue = this.citaForm.value;
      // Convertimos la fecha de vuelta a objeto Date
      const citaParaGuardar: Cita = {
        ...formValue,
        fecha: new Date(formValue.fecha)
      };
      this.guardar.emit(citaParaGuardar);
    }
  }
}
