import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { RezervacijaService } from 'src/app/services/rezervacija.service';
import { SalaService } from 'src/app/services/sala.service';
import { FilmService } from 'src/app/services/film.service';
import { Sala } from 'src/app/models/sala.model';
import { Film } from 'src/app/models/film.model';

@Component({
  selector: 'app-rezervacija-dialog',
  templateUrl: './rezervacija-dialog.component.html',
  styleUrls: ['./rezervacija-dialog.component.css']
})
export class RezervacijaDialogComponent implements OnInit {
  public flag!: number;

  public sale: Sala[] = [];
  public filmovi: Film[] = [];

  // za mat-select da prepozna selektovanu salu/film (kod update)
  compareById = (a: any, b: any) => a && b && a.id === b.id;

  constructor(
    public dialogRef: MatDialogRef<RezervacijaDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private service: RezervacijaService,
    private salaService: SalaService,
    private filmService: FilmService
  ) {}

  ngOnInit(): void {
    this.salaService.getAllSala().subscribe({
      next: (res) => (this.sale = res),
      error: (err) => console.log(err)
    });

    this.filmService.getAll().subscribe({
      next: (res) => (this.filmovi = res),
      error: (err) => console.log(err)
    });

    // ako ti datum dolazi kao string "2025-03-10T00:00:00" ili "10.03.2025 00:00"
    // pretvori u Date da mat-datepicker radi normalno
    if (this.data?.datum && !(this.data.datum instanceof Date)) {
      this.data.datum = new Date(this.data.datum);
    }

    // defaulti za ADD da ne budu undefined
    if (this.flag === 1) {
      this.data.placeno = this.data.placeno ?? false;
      this.data.brojOsoba = this.data.brojOsoba ?? 1;
      this.data.cenaKarte = this.data.cenaKarte ?? 0;
      this.data.datum = this.data.datum ?? new Date();
    }
  }

  private toLocalDateTimeString(d: Date): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    return (
      d.getFullYear() +
      '-' + pad(d.getMonth() + 1) +
      '-' + pad(d.getDate()) +
      'T' + pad(d.getHours()) +
      ':' + pad(d.getMinutes()) +
      ':' + pad(d.getSeconds())
    );
  }

  private buildPayload(): any {
    const d = new Date(this.data.datum);

    return {
      brojOsoba: this.data.brojOsoba,
      cenaKarte: this.data.cenaKarte,
      placeno: this.data.placeno,
      datum: this.toLocalDateTimeString(d),
      sala: this.data.sala ? { id: this.data.sala.id } : null,
      film: this.data.film ? { id: this.data.film.id } : null
    };
  }

  public confirm(): void {
    const payload = this.buildPayload();

    if (this.flag === 1) {
      // ADD: ne šalji ID, backend generiše
      this.service.addRezervacija(payload).subscribe({
        next: () => this.dialogRef.close(1),
        error: (err) => console.log('ADD error', err)
      });
    } else if (this.flag === 2) {
      // UPDATE: ide id u URL, payload nema id
      this.service.updateRezervacija(this.data.id, payload).subscribe({
        next: () => this.dialogRef.close(1),
        error: (err) => console.log('UPDATE error', err)
      });
    } else if (this.flag === 3) {
      this.service.deleteRezervacija(this.data.id).subscribe({
        next: () => this.dialogRef.close(1),
        error: (err) => console.log('DELETE error', err)
      });
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
