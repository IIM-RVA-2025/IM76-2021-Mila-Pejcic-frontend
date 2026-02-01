import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FILM_URL } from '../constants';
import { Film } from '../models/film.model';

@Injectable({
  providedIn: 'root'
})
export class FilmService {

  constructor(private http: HttpClient) {}

  getAll(): Observable<Film[]> {
    return this.http.get<Film[]>(FILM_URL);
  }

  getOne(id: number): Observable<Film> {
    return this.http.get<Film>(`${FILM_URL}/${id}`);
  }

  create(f: Film): Observable<Film> {
    return this.http.post<Film>(FILM_URL, f);
  }

  update(id: number, f: Film): Observable<Film> {
    return this.http.put<Film>(`${FILM_URL}/${id}`, f);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${FILM_URL}/${id}`);
  }
}
