import { MatTableDataSource } from '@angular/material/table';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';

import { Rezervacija } from 'src/app/models/rezervacija.model';
import { RezervacijaService } from 'src/app/services/rezervacija.service';
import { RezervacijaDialogComponent } from 'src/app/dialogs/rezervacija-dialog/rezervacija-dialog.component';

@Component({
  selector: 'app-rezervacija',
  templateUrl: './rezervacija.component.html',
  styleUrls: ['./rezervacija.component.css']
})
export class RezervacijaComponent implements OnInit, OnDestroy {

  displayedColumns = ['id', 'brojOsoba', 'cenaKarte', 'datum', 'placeno', 'sala', 'film', 'actions'];
  dataSource!: MatTableDataSource<Rezervacija>;
  subscription!: Subscription;

  @ViewChild(MatSort, { static: false }) sort!: MatSort;
  @ViewChild(MatPaginator, { static: false }) paginator!: MatPaginator;

  constructor(private service: RezervacijaService, public dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

public loadData(): void {
  this.subscription = this.service.getAllRezervacije().subscribe({
    next: (data: Rezervacija[]) => {
      this.dataSource = new MatTableDataSource<Rezervacija>(data);

      // ✅ custom filter (film naziv, sala id, datum, placeno...)
      this.dataSource.filterPredicate = (row: Rezervacija, filter: string) => {
        const f = filter.trim().toLowerCase();

        const filmNaziv = (row.film?.naziv ?? '').toLowerCase();
        const salaText = String(row.sala?.id ?? '').toLowerCase();
        const brojOsoba = String(row.brojOsoba ?? '').toLowerCase();
        const cenaKarte = String(row.cenaKarte ?? '').toLowerCase();
        const placeno = row.placeno ? 'da' : 'ne';

        // datum može biti string ili Date – pretvori u string za pretragu
        const datumText = row.datum ? String(row.datum).toLowerCase() : '';

        const combined = [
          String(row.id),
          filmNaziv,
          salaText,
          brojOsoba,
          cenaKarte,
          placeno,
          datumText
        ].join(' ');

        return combined.includes(f);
      };

      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
    },
    error: (err) => console.log(err)
  });

}



  public openDialog(flag: number, row?: Rezervacija): void {
  const data = row
    ? { ...row }
    : { brojOsoba: 1, cenaKarte: 0, placeno: false, datum: new Date(), sala: null, film: null, vreme: '12:00' };

  const dialogRef = this.dialog.open(RezervacijaDialogComponent, { data });
  dialogRef.componentInstance.flag = flag;

  dialogRef.afterClosed().subscribe((result) => {
    if (result == 1) this.loadData();
  });
}



public applyFilter(event: Event): void {
  const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource.filter = filterValue.trim().toLowerCase();
}

}
