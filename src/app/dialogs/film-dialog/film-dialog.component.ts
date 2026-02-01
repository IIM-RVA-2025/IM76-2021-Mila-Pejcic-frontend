import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Film } from 'src/app/models/film.model';
import { FilmService } from 'src/app/services/film.service';

@Component({
  selector: 'app-film-dialog',
  templateUrl: './film-dialog.component.html',
  styleUrls: ['./film-dialog.component.css']
})
export class FilmDialogComponent {

  public flag!: number; // 1-add, 2-update, 3-delete

  constructor(
    public dialogRef: MatDialogRef<FilmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Film,
    private filmService: FilmService
  ) {}

  // ✅ ADD
  add(): void {
    const filmZaSlanje: any = { ...this.data };
    delete filmZaSlanje.id; // ✅ da ne šalješ id (backend generiše)

    this.filmService.create(filmZaSlanje).subscribe({
      next: (res) => this.dialogRef.close(res),
      error: (err) => console.log(err)
    });
  }

  // ✅ UPDATE
  update(): void {
    this.filmService.update(this.data.id, this.data).subscribe({
      next: (res) => this.dialogRef.close(res),
      error: (err) => console.log(err)
    });
  }

  // ✅ DELETE
  delete(): void {
    this.filmService.delete(this.data.id).subscribe({
      next: () => this.dialogRef.close(),
      error: (err) => console.log(err)
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
