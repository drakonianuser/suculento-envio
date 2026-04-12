import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthUser, LoginRequest, PermisoRuta } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _currentUser = signal<AuthUser | null>(null);

  readonly currentUser = this._currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this._currentUser() !== null);

  readonly permissions = computed(() => {
    const perms = this._currentUser()?.permisos ?? [];
    return new Map<string, PermisoRuta>(perms.map((p) => [p.ruta, p]));
  });

  canRead(ruta: string): boolean {
    return this.permissions().get(ruta)?.puedeLeer ?? false;
  }

  canCreate(ruta: string): boolean {
    return this.permissions().get(ruta)?.puedeCrear ?? false;
  }

  canUpdate(ruta: string): boolean {
    return this.permissions().get(ruta)?.puedeActualizar ?? false;
  }

  canDelete(ruta: string): boolean {
    return this.permissions().get(ruta)?.puedeEliminar ?? false;
  }

  async login(credentials: LoginRequest): Promise<void> {
    const user = await firstValueFrom(
      this.http.post<AuthUser>(`${environment.apiUrl}/auth/login`, credentials)
    );
    this._currentUser.set(user);
    await this.router.navigate(['/dashboard']);
  }

  async logout(): Promise<void> {
    try {
      await firstValueFrom(this.http.post(`${environment.apiUrl}/auth/logout`, {}));
    } catch {
      // Ignorar errores de red al hacer logout
    }
    this._currentUser.set(null);
    await this.router.navigate(['/login']);
  }

  async restoreSession(): Promise<void> {
    try {
      const user = await firstValueFrom(
        this.http.get<AuthUser>(`${environment.apiUrl}/auth/me`)
      );
      this._currentUser.set(user);
    } catch {
      this._currentUser.set(null);
    }
  }
}
