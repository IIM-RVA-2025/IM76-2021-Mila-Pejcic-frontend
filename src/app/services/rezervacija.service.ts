import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { REZERVACIJA_URL } from "../constants";
import { Rezervacija } from "../models/rezervacija.model";

@Injectable({ providedIn: 'root' })
export class RezervacijaService {
  constructor(private http: HttpClient) {}

  getAllRezervacije(): Observable<Rezervacija[]> {
    return this.http.get<Rezervacija[]>(REZERVACIJA_URL);
  }

  getRezervacijaById(id: number): Observable<Rezervacija> {
    return this.http.get<Rezervacija>(`${REZERVACIJA_URL}/${id}`);
  }

  addRezervacija(rez: Rezervacija): Observable<Rezervacija> {
    return this.http.post<Rezervacija>(REZERVACIJA_URL, rez);
  }

  updateRezervacija(id: number, rez: Rezervacija): Observable<Rezervacija> {
    return this.http.put<Rezervacija>(`${REZERVACIJA_URL}/${id}`, rez);
  }

  deleteRezervacija(id: number): Observable<any> {
    return this.http.delete(`${REZERVACIJA_URL}/${id}`);
  }
}
