import { MatTableDataSource } from '@angular/material/table';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';

import { Film } from 'src/app/models/film.model';
import { FilmService } from 'src/app/services/film.service';
import { FilmDialogComponent } from 'src/app/dialogs/film-dialog/film-dialog.component';

@Component({
  selector: 'app-film',
  templateUrl: './film.component.html',
  styleUrls: ['./film.component.css']
})
export class FilmComponent implements OnInit, OnDestroy {

  displayedColumns = ['id', 'naziv', 'zanr', 'trajanje', 'recenzija', 'actions'];
  dataSource!: MatTableDataSource<Film>;
  subscription!: Subscription;

  @ViewChild(MatSort, { static: false }) sort!: MatSort;
  @ViewChild(MatPaginator, { static: false }) paginator!: MatPaginator;

  constructor(private service: FilmService, public dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  public loadData(): void {
    this.subscription = this.service.getAll().subscribe(
      (data) => {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
      },
      (error: Error) => console.log(error.name + ' ' + error.message)
    );
  }

  public openDialog(flag: number, row?: Film): void {
    const dialogRef = this.dialog.open(FilmDialogComponent, {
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
