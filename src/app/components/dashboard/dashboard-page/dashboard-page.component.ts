import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CitasPageComponent } from '../../citas/citas-page/citas-page.component';
import { UsersPageComponent } from '../../users/users-page/users-page.component';
import { AuthService } from '../../../core/auth/auth.service';
import { TranslocoModule } from '@ngneat/transloco';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  // 2. Añade los componentes hijos a los imports
  imports: [CommonModule, CitasPageComponent, UsersPageComponent,TranslocoModule],
  templateUrl: './dashboard-page.component.html',
})
export class DashboardPageComponent {
  // 3. Inyecta AuthService para usarlo en el template
  constructor(public authService: AuthService) { }
}
