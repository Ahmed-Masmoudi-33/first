import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {MatTableDataSource} from "@angular/material/table";
import {Evt} from "../../Models/Evt";
import {HttpClient} from "@angular/common/http";
import {EvtService} from "../../Services/evt.service";
import {MatPaginator} from "@angular/material/paginator";
import {MatSort} from "@angular/material/sort";
import {EvtCreateComponent} from "../evt-create/evt-create.component";
import {MatDialog} from "@angular/material/dialog";

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent  implements OnInit ,AfterViewInit {
  //recuperer les donnes a partir du service
  //dataSource: Evt[]=[];
  dataSource: MatTableDataSource<Evt> = new MatTableDataSource();
  displayedColumns: string[] = ['id', 'titre', 'dateDebut', 'dateFin', "Lieu"];

  constructor(private EX: EvtService,private dialog:MatDialog) {
  }
open() {
    this.dialog.open(EvtCreateComponent)
}
  ngOnInit() {
    this.fetch()
  }

  fetch() {
    this.EX.GetAllEvents().subscribe(m => {
      this.dataSource.data = m;
    })
  }
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }


}
