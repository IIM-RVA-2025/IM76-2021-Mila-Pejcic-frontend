import { Component, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';

import { Sala } from 'src/app/models/sala.model';
import { Bioskop } from 'src/app/models/bioskop.model';
import { SalaService } from 'src/app/services/sala.service';
import { SalaDialogComponent } from 'src/app/dialogs/sala-dialog/sala-dialog.component';

@Component({
  selector: 'app-sale-za-bioskop',
  templateUrl: './sale-za-bioskop.component.html',
  styleUrls: ['./sale-za-bioskop.component.css']
})
export class SaleZaBioskopComponent implements OnChanges {

  @Input() childSelectedBioskop!: Bioskop;

  displayedColumns = ['id', 'kapacitet', 'brojRedova', 'actions'];
  dataSource!: MatTableDataSource<Sala>;

  @ViewChild(MatSort, { static: false }) sort!: MatSort;
  

  constructor(private salaService: SalaService, public dialog: MatDialog) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (this.childSelectedBioskop?.id) {
      this.loadData();
    }
  }

  loadData(): void {
    this.salaService.getSaleByBioskop(this.childSelectedBioskop.id).subscribe({
      next: (data) => {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.sort = this.sort;
        
      },
      error: (err) => console.log('SaleZaBioskop ERROR:', err)
    });
  }

  applyFilter(event: any): void {
    let filter = event.target.value;
    filter = filter.trim().toLowerCase();
    this.dataSource.filter = filter;
  }

  openDialog(flag: number, sala?: Sala): void {
    // add -> prazna sala + obavezno bioskop izabran
    const data: Sala = sala
      ? { ...sala }
      : { id: 0, kapacitet: 0, brojRedova: 0, bioskop: this.childSelectedBioskop };

    const dialogRef = this.dialog.open(SalaDialogComponent, { data });
    dialogRef.componentInstance.flag = flag;

    // BITNO: kod update/delete bioskop već postoji u sala, ali mi svakako osiguramo
    dialogRef.componentInstance.data.bioskop = this.childSelectedBioskop;

    dialogRef.afterClosed().subscribe((result) => {
      if (result == 1) this.loadData();
    });
  }
}
