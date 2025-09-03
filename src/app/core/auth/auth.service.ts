import { inject, Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { User, UserRole } from '../../shared/models/user-role';
import { BehaviorSubject, map, Observable, of, tap } from 'rxjs';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { GetPeopleService } from '../getData/get-people.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;

  private userMockConsume = inject(GetPeopleService)
  public currentUser$: Observable<User | null>;


  // 2. Inyecta PLATFORM_ID en el constructor
  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    let initialUser: User | null = null;

    // 3. Protege la lectura de localStorage
    if (isPlatformBrowser(this.platformId)) {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        initialUser = JSON.parse(storedUser);
      }
    }

    this.currentUserSubject = new BehaviorSubject<User | null>(initialUser);
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  login(userN: string, password: string): Observable<User | null> {
    return this.userMockConsume.getUser().pipe(
      map(users => {
        const foundUser = users.find(u => u.username.toLowerCase() === userN.toLowerCase() && u.password.toLowerCase() === password.toLowerCase());
        return foundUser || null;
      }),

      tap(user => {
        if (user) {
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('currentUser', JSON.stringify(user));
          }
          this.currentUserSubject.next(user);
        }
      })
    );
  }

  logout(): void {
    // 5. Protege la eliminación de localStorage
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('currentUser');
    }
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!this.currentUserValue;
  }

  hasRole(role: UserRole): boolean {
    return this.currentUserValue?.role === role;
  }
}
