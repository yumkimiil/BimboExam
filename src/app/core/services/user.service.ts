import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Address, People } from '../../shared/models/people';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersSubject = new BehaviorSubject<People[]>([]);
  public users$ = this.usersSubject.asObservable();

  private featuredIdsSubject = new BehaviorSubject<Set<number>>(new Set());
  public featuredIds$ = this.featuredIdsSubject.asObservable();

  private readonly USERS_KEY = 'app_users';
  private readonly FEATURED_KEY = 'app_featured_users';
  private dataLoaded = false;
  private readonly url = 'https://jsonplaceholder.typicode.com/users'
  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.loadInitialData();
  }

  private loadInitialData(): void {
    if (isPlatformBrowser(this.platformId)) {
      const storedUsers = localStorage.getItem(this.USERS_KEY);
      const storedFeatured = localStorage.getItem(this.FEATURED_KEY);

      if (storedFeatured) {
        this.featuredIdsSubject.next(new Set(JSON.parse(storedFeatured)));
      }

      if (storedUsers) {
        this.usersSubject.next(JSON.parse(storedUsers));
        this.dataLoaded = true;
      } else {
        this.http.get<People[]>(this.url).subscribe(users => {
          this.usersSubject.next(users);
          this.saveUsersToLocalStorage(users);
          this.dataLoaded = true;
        });
      }
    }
  }

  private saveUsersToLocalStorage(users: People[]): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    }
  }

  private saveFeaturedToLocalStorage(ids: Set<number>): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.FEATURED_KEY, JSON.stringify(Array.from(ids)));
    }
  }

  // --- CRUD Operations ---

  getUserById(id: number): People | undefined {
    return this.usersSubject.value.find(user => user.id === id);
  }

  addUser(formValue: Partial<People> & { /* ... */ }): Observable<{ success: boolean; message?: string }> {
    const currentUsers = this.usersSubject.value;
    const newId = currentUsers.length > 0 ? Math.max(...currentUsers.map(u => u.id)) + 1 : 1;

    const newUser: People = {
      id: newId,
      name: formValue.name || '',
      username: formValue.username || '',
      email: formValue.email || '',
      phone: formValue.phone || '',
      website: 'bimbo',
      address: {
        street: formValue.address?.street || '',
        city: formValue.address?.city || '',
        suite: 'test',
        zipcode: 'test',
        geo: { lat: '3', lng: '3' }
      },
      company: {
        name: 'bim-boo',
        catchPhrase: 'test',
        bs: 'test'
      }
    };

    const duplicateCheck = this.isDuplicate(newUser);
    if (duplicateCheck.duplicate) {
      return of({ success: false, message: duplicateCheck.message });
    }

    const updatedUsers = [...this.usersSubject.value, newUser];
    this.usersSubject.next(updatedUsers);
    this.saveUsersToLocalStorage(updatedUsers);

    return of({ success: true });
  }


  updateUser(updatedUserFromForm: People): Observable<{ success: boolean; message?: string }> {
    const duplicateCheck = this.isDuplicate(updatedUserFromForm);
    if (duplicateCheck.duplicate) {
      return of({ success: false, message: duplicateCheck.message });
    }

    const currentUsers = this.usersSubject.value;
    const index = currentUsers.findIndex(user => user.id === updatedUserFromForm.id);

    if (index > -1) {
      const originalUser = currentUsers[index];
      const mergedUser = {
        ...originalUser,
        ...updatedUserFromForm,
        address: {
          ...originalUser.address,
          ...updatedUserFromForm.address
        }
      };

      const updatedUsers = [...currentUsers];
      updatedUsers[index] = mergedUser;

      this.usersSubject.next(updatedUsers);
      this.saveUsersToLocalStorage(updatedUsers);
      return of({ success: true });
    }

    return of({ success: false, message: 'Usuario no encontrado para actualizar.' });
  }


  private isDuplicate(user: People): { duplicate: boolean; message: string } {
    const currentUsers = this.usersSubject.value;
    const otherUsers = user.id ? currentUsers.filter(u => u.id !== user.id) : currentUsers;

    const userExists = otherUsers.some(u => u.username.toLowerCase() === user.username.toLowerCase());
    if (userExists) {
      return { duplicate: true, message: `El nombre de usuario '${user.username}' ya existe.` };
    }

    const phoneExists = otherUsers.some(u => u.phone === user.phone);
    if (phoneExists) {
      return { duplicate: true, message: `El teléfono '${user.phone}' ya está registrado.` };
    }

    return { duplicate: false, message: '' };
  }
  deleteUser(id: number): void {
    const updatedUsers = this.usersSubject.value.filter(user => user.id !== id);
    this.usersSubject.next(updatedUsers);
    this.saveUsersToLocalStorage(updatedUsers);
    this.toggleFeatured(id, true);
  }


  toggleFeatured(id: number, forceRemove = false): void {
    const currentFeatured = new Set(this.featuredIdsSubject.value);
    if (forceRemove || currentFeatured.has(id)) {
      currentFeatured.delete(id);
    } else {
      currentFeatured.add(id);
    }
    this.featuredIdsSubject.next(currentFeatured);
    this.saveFeaturedToLocalStorage(currentFeatured);
  }
}
