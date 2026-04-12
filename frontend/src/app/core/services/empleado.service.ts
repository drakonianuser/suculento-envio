import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { Empleado } from '../../shared/models/empleado.model';

@Injectable({ providedIn: 'root' })
export class EmpleadoService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/empleados`;

  getAll(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.url);
  }

  getById(id: number): Observable<Empleado> {
    return this.http.get<Empleado>(`${this.url}/${id}`);
  }

  create(empleado: Omit<Empleado, 'idEmpleado' | 'estado'>): Observable<{ idEmpleado: number; message: string }> {
    return this.http.post<{ idEmpleado: number; message: string }>(this.url, empleado);
  }

  update(id: number, empleado: Omit<Empleado, 'idEmpleado' | 'estado'>): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.url}/${id}`, empleado);
  }

  cambiarEstado(id: number, estado: 'ACTIVO' | 'INACTIVO'): Observable<{ message: string }> {
    return this.http.patch<{ message: string }>(`${this.url}/${id}/estado`, { estado });
  }
}
