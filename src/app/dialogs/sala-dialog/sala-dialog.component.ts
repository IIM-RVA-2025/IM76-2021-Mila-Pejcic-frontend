import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Sala } from 'src/app/models/sala.model';
import { Bioskop } from 'src/app/models/bioskop.model';
import { SalaService } from 'src/app/services/sala.service';
import { BioskopService } from 'src/app/services/bioskop.service';

@Component({
  selector: 'app-sala-dialog',
  templateUrl: './sala-dialog.component.html',
  styleUrls: ['./sala-dialog.component.css']
})
export class SalaDialogComponent implements OnInit {

  flag!: number; // 1-add, 2-update, 3-delete
  bioskopi: Bioskop[] = [];

  constructor(
    public snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<SalaDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Sala,
    public salaService: SalaService,
    public bioskopService: BioskopService
  ) {}

  ngOnInit(): void {
    this.bioskopService.getAll().subscribe({
      next: (res) => this.bioskopi = res,
      error: (err) => console.log('Bioskop list ERROR:', err)
    });
  }

  // bitno za mat-select kad je objekat (da zna šta je izabrano kod update)
  compareBioskop(a: Bioskop, b: Bioskop): boolean {
    return a?.id === b?.id;
  }

  public add(): void {
    // da ne šalješ postojeći id
    (this.data as any).id = 0;

    this.salaService.create(this.data).subscribe({
      next: (res) => {
        this.snackBar.open(`Sala je uspešno dodata (id: ${res.id})`, 'U redu', { duration: 3500 });
      },
      error: (err) => {
        console.log(err);
        this.snackBar.open('Neuspešno dodavanje!', 'Zatvori', { duration: 3500 });
      }
    });
  }

  public update(): void {
    this.salaService.update(this.data.id, this.data).subscribe({
      next: (res) => {
        this.snackBar.open(`Sala sa id ${res.id} je uspešno ažurirana`, 'U redu', { duration: 3500 });
      },
      error: (err) => {
        console.log(err);
        this.snackBar.open('Neuspešno ažuriranje!', 'Zatvori', { duration: 3500 });
      }
    });
  }

  public delete(): void {
    this.salaService.delete(this.data.id).subscribe({
      next: () => {
        this.snackBar.open('Sala je uspešno obrisana', 'U redu', { duration: 3500 });
      },
      error: (err) => {
        console.log(err);
        this.snackBar.open('Neuspešno brisanje!', 'Zatvori', { duration: 3500 });
      }
    });
  }

  public cancel(): void {
    this.dialogRef.close();
    this.snackBar.open('Odustali ste od izmene!', 'Zatvori', { duration: 2500 });
  }
}
