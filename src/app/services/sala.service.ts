import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SALA_URL, SALE_BY_BIOSKOP_URL } from '../constants';
import { Sala } from '../models/sala.model';

@Injectable({ providedIn: 'root' })
export class SalaService {
  constructor(private http: HttpClient) {}

  getAllSala(): Observable<Sala[]> {
    return this.http.get<Sala[]>(SALA_URL);
  }

  getSaleByBioskop(bioskopId: number): Observable<Sala[]> {
    return this.http.get<Sala[]>(`${SALE_BY_BIOSKOP_URL}/${bioskopId}`);
  }

  create(s: Sala): Observable<Sala> {
    return this.http.post<Sala>(SALA_URL, s);
  }

  update(id: number, s: Sala): Observable<Sala> {
    return this.http.put<Sala>(`${SALA_URL}/${id}`, s);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${SALA_URL}/${id}`);
  }
}
