import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Bioskop } from 'src/app/models/bioskop.model';
import { BioskopService } from 'src/app/services/bioskop.service';

@Component({
  selector: 'app-bioskop-dialog',
  templateUrl: './bioskop-dialog.component.html',
  styleUrls: ['./bioskop-dialog.component.css']
})
export class BioskopDialogComponent {

  flag!: number;

  constructor(
    public snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<BioskopDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Bioskop,
    public service: BioskopService
  ) {}

  public add(): void {
    // bitno: ne šaljemo id kod kreiranja
    delete (this.data as any).id;

    this.service.create(this.data).subscribe({
      next: (res) => {
        this.snackBar.open(
          `Bioskop "${res.naziv}" je uspešno dodat`,
          'U redu',
          { duration: 3500 }
        );
      },
      error: (err) => {
        console.log(err);
        this.snackBar.open(
          `Neuspešno dodavanje!`,
          'Zatvori',
          { duration: 3500 }
        );
      }
    });
  }

  public update(): void {
    this.service.update(this.data.id, this.data).subscribe({
      next: (res) => {
        this.snackBar.open(
          `Bioskop sa id ${res.id} je uspešno ažuriran`,
          'U redu',
          { duration: 3500 }
        );
      },
      error: (err) => {
        console.log(err);
        this.snackBar.open(
          `Neuspešno ažuriranje!`,
          'Zatvori',
          { duration: 3500 }
        );
      }
    });
  }

  public delete(): void {
    this.service.delete(this.data.id).subscribe({
      next: () => {
        this.snackBar.open(
          `Bioskop je uspešno obrisan`,
          'U redu',
          { duration: 3500 }
        );
      },
      error: (err) => {
        console.log(err);
        this.snackBar.open(
          `Neuspešno brisanje!`,
          'Zatvori',
          { duration: 3500 }
        );
      }
    });
  }

  public cancel(): void {
    this.dialogRef.close();
    this.snackBar.open(
      `Odustali ste od izmene!`,
      'Zatvori',
      { duration: 3500 }
    );
  }
}
