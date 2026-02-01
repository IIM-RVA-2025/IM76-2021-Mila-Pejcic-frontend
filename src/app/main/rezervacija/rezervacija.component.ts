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
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
    },
    error: (err) => {
      console.log(err);
    }
  });
}


  public openDialog(flag: number, row?: Rezervacija): void {
    const dialogRef = this.dialog.open(RezervacijaDialogComponent, {
      data: row ? { ...row } : {}
    });

    dialogRef.componentInstance.flag = flag;

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 1) this.loadData();
    });
  }

  public applyFilter(event: any): void {
    let filterValue = event.target.value;
    filterValue = filterValue.trim().toLowerCase();
    this.dataSource.filter = filterValue;
  }
}
