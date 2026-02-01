import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BIOSKOP_URL } from '../constants';
import { Bioskop } from '../models/bioskop.model';

@Injectable({
  providedIn: 'root'
})
export class BioskopService {

  constructor(private http: HttpClient) {}
  getAllBioskop(): Observable<Bioskop[]> {
  return this.getAll();
}


  getAll(): Observable<Bioskop[]> {
    return this.http.get<Bioskop[]>(BIOSKOP_URL);
  }

  getOne(id: number): Observable<Bioskop> {
    return this.http.get<Bioskop>(`${BIOSKOP_URL}/${id}`);
  }

  create(b: Bioskop): Observable<Bioskop> {
    return this.http.post<Bioskop>(BIOSKOP_URL, b);
  }

  update(id: number, b: Bioskop): Observable<Bioskop> {
    return this.http.put<Bioskop>(`${BIOSKOP_URL}/${id}`, b);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${BIOSKOP_URL}/${id}`);
  }
}
