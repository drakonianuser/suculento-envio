import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { Proveedor } from '../../shared/models/proveedor.model';

@Injectable({ providedIn: 'root' })
export class ProveedorService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/proveedores`;

  getAll(): Observable<Proveedor[]> {
    return this.http.get<Proveedor[]>(this.url);
  }

  getById(id: number): Observable<Proveedor> {
    return this.http.get<Proveedor>(`${this.url}/${id}`);
  }

  create(proveedor: Omit<Proveedor, 'idProveedor' | 'estado'>): Observable<{ idProveedor: number; message: string }> {
    return this.http.post<{ idProveedor: number; message: string }>(this.url, proveedor);
  }

  update(id: number, proveedor: Omit<Proveedor, 'idProveedor' | 'estado'>): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.url}/${id}`, proveedor);
  }

  cambiarEstado(id: number, estado: 'ACTIVO' | 'INACTIVO'): Observable<{ message: string }> {
    return this.http.patch<{ message: string }>(`${this.url}/${id}/estado`, { estado });
  }
}
