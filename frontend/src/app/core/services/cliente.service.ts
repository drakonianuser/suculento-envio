import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { Cliente } from '../../shared/models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/clientes`;

  getAll(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.url);
  }

  getById(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.url}/${id}`);
  }

  create(cliente: Omit<Cliente, 'idCliente'>): Observable<{ idCliente: number; message: string }> {
    return this.http.post<{ idCliente: number; message: string }>(this.url, cliente);
  }

  update(id: number, cliente: Omit<Cliente, 'idCliente'>): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.url}/${id}`, cliente);
  }
}
