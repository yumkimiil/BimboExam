import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { People } from '../../shared/models/people';
import { User } from '../../shared/models/user-role';

@Injectable({
  providedIn: 'root'
})
export class GetPeopleService {
  private http = inject(HttpClient)
  private readonly url = 'https://jsonplaceholder.typicode.com/users'
  private readonly urlUser = 'assets/users.json'

  constructor() { }

  getData(): Observable<People[]> {
    return this.http.get<People[]>(this.url)
  }

  getUser(): Observable<User[]> {
    return this.http.get<User[]>(this.urlUser)

  }
}
