import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, map, tap } from 'rxjs';
import { LoadingService } from './loading.service';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  image?: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private base = 'https://dummyjson.com/users';
  private usersCache: User[] | null = null;

  constructor(private http: HttpClient, private loading: LoadingService) {}

  getUsers(
    limit = 100,
    skip = 0
  ): Observable<{ users: User[]; total: number }> {
    if (this.usersCache) {
      return of({ users: this.usersCache, total: this.usersCache.length });
    }
    this.loading.start();
    return this.http
      .get<{ users: User[]; total: number }>(
        `${this.base}?limit=${limit}&skip=${skip}`
      )
      .pipe(
        tap((resp) => (this.usersCache = resp.users)) // cache the users
      );
  }

  getUserById(id: number): Observable<User> {
    if (this.usersCache) {
      const cached = this.usersCache.find((u) => u.id === id);
      if (cached) return of(cached);
    }
    this.loading.start();

    return this.http.get<User>(`${this.base}/${id}`);
  }
}
