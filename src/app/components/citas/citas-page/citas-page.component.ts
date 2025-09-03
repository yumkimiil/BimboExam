import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Cita } from '../../../shared/models/cita';
import { CitaFormComponent } from "../cita-form/cita-form.component";
import { CitaListComponent } from "../cita-list/cita-list.component";
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';

import { CITAS_VISIBLES } from '../../../../assets/const';
import { TranslocoModule } from '@ngneat/transloco';
declare var bootstrap: any;
@Component({
  selector: 'app-citas-page',
  standalone: true,
  imports: [CitaListComponent, CommonModule, TranslocoModule, CitaFormComponent],
  templateUrl: './citas-page.component.html',
  styleUrl: './citas-page.component.scss'
})
export class CitasPageComponent implements OnInit {
  citas: Cita[] = [];
  citaSeleccionada: Cita | null = null;
  citaParaVer: Cita | null = null;
  infoModal: any;
  private citaModal: any;
  constructor(@Inject(PLATFORM_ID) private platformId: Object,
    public authService: AuthService) { }

  ngOnInit(): void {

    this.citas = CITAS_VISIBLES
  }
  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const citaModalEl = document.getElementById('citaModal');
      if (citaModalEl) this.citaModal = new bootstrap.Modal(citaModalEl);
      const infoModalEl = document.getElementById('infoCitaModal');
      if (infoModalEl) this.infoModal = new bootstrap.Modal(infoModalEl);
    }
  }


  verInfo(cita: Cita): void {
    this.citaParaVer = cita;
    if (this.infoModal) {
      this.infoModal.show();
    }
  }
  abrirModalParaCrear(): void {
    this.citaSeleccionada = null;

  }


  onGuardarCita(cita: Cita): void {
    if (cita.id) { // Actualizar
      const index = this.citas.findIndex(c => c.id === cita.id);
      if (index > -1) {
        this.citas[index] = cita;
      }
    } else { // Crear
      cita.id = Date.now();
      this.citas.push(cita);
    }
    this.cerrarModal();
  }



  cerrarModal(): void {
    if (this.citaModal) { 
      this.citaModal.hide();
    }
  }

  abrirModalParaEditar(cita: Cita): void {
    this.citaSeleccionada = { ...cita };
    if (this.citaModal) {
      this.citaModal.show();
    }
  }
}
