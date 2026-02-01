// src/app/dialogs/rezervacija-dialog/rezervacija-dialog.component.ts
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Rezervacija } from 'src/app/models/rezervacija.model';

@Component({
  selector: 'app-rezervacija-dialog',
  templateUrl: './rezervacija-dialog.component.html',
  styleUrls: ['./rezervacija-dialog.component.css']
})
export class RezervacijaDialogComponent {
  public flag!: number;

  constructor(
    public dialogRef: MatDialogRef<RezervacijaDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Rezervacija
  ) {}

  cancel(): void {
    this.dialogRef.close();
  }
}
