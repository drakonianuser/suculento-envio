import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { Venta, NuevaVenta } from '../../shared/models/venta.model';

@Injectable({ providedIn: 'root' })
export class VentaService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/ventas`;

  getAll(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.url);
  }

  getById(id: number): Observable<Venta> {
    return this.http.get<Venta>(`${this.url}/${id}`);
  }

  create(venta: NuevaVenta): Observable<{ idVenta: number; message: string }> {
    return this.http.post<{ idVenta: number; message: string }>(this.url, venta);
  }

  cambiarEstado(id: number, estado: string): Observable<{ message: string }> {
    return this.http.patch<{ message: string }>(`${this.url}/${id}/estado`, { estado });
  }
}
