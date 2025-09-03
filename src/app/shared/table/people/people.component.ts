import { Component, inject } from '@angular/core';
import { COLUMNAS_VISIBLES, DEFINICION_COLUMNAS } from '../../../../assets/const';
import { CommonModule } from '@angular/common';
import { GetPeopleService } from '../../../core/getData/get-people.service';
import { Observable } from 'rxjs';
import { People } from '../../models/people';

@Component({
  selector: 'app-people',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './people.component.html',
  styleUrl: './people.component.scss'
})
export class PeopleComponent {
  columnas = DEFINICION_COLUMNAS;
  columnasMostradas = COLUMNAS_VISIBLES;
  private getDataService = inject(GetPeopleService)
  public data$: Observable<People[]> = this.getDataService.getData();

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.

  }

  getValorAnidado(objeto: any, path: string): any {
    return path.split('.').reduce((o, key) => (o && o[key] !== 'undefined' ? o[key] : null), objeto);
  }


}
