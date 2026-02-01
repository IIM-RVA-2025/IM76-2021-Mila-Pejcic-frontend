import { MatTableDataSource } from '@angular/material/table';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';

import { Bioskop } from 'src/app/models/bioskop.model';
import { BioskopService } from 'src/app/services/bioskop.service';
import { BioskopDialogComponent } from 'src/app/dialogs/bioskop-dialog/bioskop-dialog.component';

@Component({
  selector: 'app-bioskop',
  templateUrl: './bioskop.component.html',
  styleUrls: ['./bioskop.component.css']
  

})
export class BioskopComponent implements OnInit, OnDestroy {

  displayedColumns = ['id', 'naziv', 'adresa', 'actions'];
  dataSource!: MatTableDataSource<Bioskop>;
  subscription!: Subscription;

  @ViewChild(MatSort, { static: false }) sort!: MatSort;
  @ViewChild(MatPaginator, { static: false }) paginator!: MatPaginator;

  constructor(private service: BioskopService, public dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngOnDestroy(): void {
    if (this.subscription) this.subscription.unsubscribe();
  }

  public loadData(): void {
  this.subscription = this.service.getAll().subscribe({
    next: (data) => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
    },
    error: (error: Error) => {
      console.log(error.name + ' ' + error.message);
    }
  });
}


  public openDialog(flag: number, id?: number, naziv?: string, adresa?: string): void {
    const dialogRef = this.dialog.open(BioskopDialogComponent, {
      data: { id, naziv, adresa }
    });

    dialogRef.componentInstance.flag = flag;

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 1) this.loadData();
    });
  }

  public applyFilter(filter: any): void {
    filter = filter.target.value;
    filter = filter.trim();
    filter = filter.toLocaleLowerCase();
    this.dataSource.filter = filter;
  }
  selektovanBioskop!: Bioskop;

  selectRow(row: Bioskop): void {
  this.selektovanBioskop = row;
}

}
