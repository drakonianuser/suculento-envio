import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { Planta } from '../../shared/models/planta.model';

@Injectable({ providedIn: 'root' })
export class PlantaService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/plantas`;

  getAll(): Observable<Planta[]> {
    return this.http.get<Planta[]>(this.url);
  }

  getById(id: number): Observable<Planta> {
    return this.http.get<Planta>(`${this.url}/${id}`);
  }

  create(planta: Omit<Planta, 'idPlanta'>): Observable<{ idPlanta: number; message: string }> {
    return this.http.post<{ idPlanta: number; message: string }>(this.url, planta);
  }

  update(id: number, planta: Omit<Planta, 'idPlanta'>): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.url}/${id}`, planta);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.url}/${id}`);
  }
}
