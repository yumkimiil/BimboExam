import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { People } from '../../../shared/models/people';
import { combineLatest, map, Observable, startWith } from 'rxjs';
import { UserService } from '../../../core/services/user.service';
import { AuthService } from '../../../core/auth/auth.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { UserFormComponent } from "../user-form/user-form.component";
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@ngneat/transloco';
declare var bootstrap: any;

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [UserFormComponent, CommonModule, ReactiveFormsModule,TranslocoModule],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss'
})
export class UsersPageComponent {
  featuredIds$: Observable<Set<number>>;
  selectedUser: People | null = null;
  userModal: any;
  errorModal: any; // NUEVO: referencia al modal de error
  errorMessage: string = ''; // NUEVO: propiedad para el mensaje de error
  // 4. Renombra users$ a allUsers$ para mayor claridad
  private allUsers$: Observable<People[]>;
  filteredUsers$: Observable<People[]>; // 5. Este será el observable que mostrará la UI

  searchControl = new FormControl(''); // 6. Crea el FormControl para el input
  userToDelete: People | null = null; // Para guardar el usuario que se va a eliminar
  deleteModal: any; // Referencia a la instancia del modal de eliminación
  constructor(
    public userService: UserService,
    public authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.allUsers$ = this.userService.users$;
    this.featuredIds$ = this.userService.featuredIds$;

    // 7. --- LÓGICA DEL FILTRADO REACTIVO ---
    this.filteredUsers$ = combineLatest([
      this.allUsers$,
      this.searchControl.valueChanges.pipe(startWith('')) // Escucha los cambios del input
    ]).pipe(
      map(([users, searchTerm]) => {
        if (!searchTerm) {
          return users; // Si no hay término de búsqueda, devuelve todos los usuarios
        }
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        return users.filter(user =>
          // Busca en múltiples campos
          user.name.toLowerCase().includes(lowerCaseSearchTerm) ||
          user.username.toLowerCase().includes(lowerCaseSearchTerm) ||
          user.email.toLowerCase().includes(lowerCaseSearchTerm) ||
          user.address.city.toLowerCase().includes(lowerCaseSearchTerm) ||
          user.company.name.toLowerCase().includes(lowerCaseSearchTerm)
        );
      })
    );
  }

  ngOnInit(): void { }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Inicialización del modal de formulario (ya lo tienes)
      const userModalEl = document.getElementById('userModal');
      if (userModalEl) this.userModal = new bootstrap.Modal(userModalEl);

      // --- NUEVO: Inicialización del modal de eliminación ---
      const deleteModalEl = document.getElementById('deleteConfirmModal');
      if (deleteModalEl) this.deleteModal = new bootstrap.Modal(deleteModalEl);
    }
  }

  // --- NUEVO: Método para abrir el modal de confirmación ---
  openDeleteModal(user: People): void {
    this.userToDelete = user; // Guardamos el usuario para mostrar su nombre y para la eliminación
    if (this.deleteModal) {
      this.deleteModal.show();
    }
  }

  // --- NUEVO: Método que se ejecuta al confirmar la eliminación ---
  confirmDelete(): void {
    // Verificamos que tengamos un usuario seleccionado para evitar errores
    if (this.userToDelete) {
      this.userService.deleteUser(this.userToDelete.id);

      // Cerramos el modal y limpiamos la selección
      if (this.deleteModal) {
        this.deleteModal.hide();
      }
      this.userToDelete = null;
    }
  }
  // MODIFICADO: El método onSaveUser ahora se suscribe
  onSaveUser(userFromForm: People): void {
    const operation$ = userFromForm.id
      ? this.userService.updateUser(userFromForm)
      // Asegúrate de que el objeto enviado a addUser tenga la estructura correcta
      : this.userService.addUser(userFromForm);

    operation$.subscribe(result => {
      if (result.success) {
        // Si la operación fue exitosa, cierra el formulario
        if (this.userModal) this.userModal.hide();
      } else {
        // Si hubo un error (duplicado), muestra el modal de error
        this.errorMessage = result.message || 'Ha ocurrido un error inesperado.';
        if (this.errorModal) this.errorModal.show();
      }
    });
  }

  openUserModal(user: People | null): void {
    this.selectedUser = user ? { ...user } : null;
    if (this.userModal) this.userModal.show();
  }

}
