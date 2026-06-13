import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface User { id: number; email: string; fullName: string; roles: string[]; enabled: boolean; }
export interface AuthResponse { token: string; tokenType: string; expiresInMs: number; user: User; }

const STORAGE_KEY = 'ev-auth';
const STORAGE = sessionStorage;   // per user choice: clears on tab close

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _state = signal<AuthResponse | null>(this.load());

  readonly user = computed(() => this._state()?.user ?? null);
  readonly token = computed(() => this._state()?.token ?? null);
  readonly isLoggedIn = computed(() => !!this._state());
  readonly isAdmin = computed(() => this._state()?.user.roles.includes('ROLE_ADMIN') ?? false);

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/users/login`, { email, password })
      .pipe(tap(res => this.persist(res)));
  }

  register(email: string, password: string, fullName: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/users/register`,
      { email, password, fullName }).pipe(tap(res => this.persist(res)));
  }

  logout() { STORAGE.removeItem(STORAGE_KEY); this._state.set(null); }

  private persist(r: AuthResponse) {
    STORAGE.setItem(STORAGE_KEY, JSON.stringify(r));
    this._state.set(r);
  }
  private load(): AuthResponse | null {
    const raw = STORAGE.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  }
}
