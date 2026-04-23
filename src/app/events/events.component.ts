import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {MatTableDataSource} from "@angular/material/table";
import {Evt} from "../../Models/Evt";
import {HttpClient} from "@angular/common/http";
import {EvtService} from "../../Services/evt.service";
import {MatPaginator} from "@angular/material/paginator";
import {MatSort} from "@angular/material/sort";
import {EvtCreateComponent} from "../evt-create/evt-create.component";
import {MatDialog,MatDialogConfig} from "@angular/material/dialog";
import { EvtDetailsComponent } from '../evt-details/evt-details.component';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent  implements OnInit ,AfterViewInit {
  //recuperer les donnes a partir du service
  //dataSource: Evt[]=[];
  dataSource: MatTableDataSource<Evt> = new MatTableDataSource();
  displayedColumns: string[] = ['id', 'titre', 'dateDebut', 'dateFin', "Lieu", "actions"];

  constructor(private ES: EvtService,private dialog:MatDialog) {
  }
open() {
   let dialogRef= this.dialog.open(EvtCreateComponent)
    dialogRef.afterClosed().subscribe((res)=>{
      //appel de service pour ajouter un evt  
      this.ES.AddEvt(res).subscribe(()=>{
        this.fetch();
      })
    })
}
  ngOnInit() {
    this.fetch()
  }

  fetch() {
    this.ES.GetAllEvents().subscribe(m => {
      this.dataSource.data = m;
    })
  }
  openEdit(id:string) {
    //ouvrir la boite de dialogue car .open() accepte seulement un objet 
    const MatDialog= new MatDialogConfig();
    MatDialog.data=id;
    let dialogRef= this.dialog.open(EvtCreateComponent,MatDialog);
    //envoyer id a la boite de dialogue
    dialogRef.afterClosed().subscribe((res)=>{if(res){
      //appel de service pour ajouter un evt  
      this.ES.UpdateEvt(res,id).subscribe(()=>{
        this.fetch();
      })
    }})

  }
  openDetails(id:string) {
  
      //appel de service pour ajouter un evt  
      this.ES.GetElementById(id).subscribe((event)=>{
        //recuperer les donnes a partir du service avec id et les envoyer a la boite de dialogue
        this.dialog.open(EvtDetailsComponent,{data:event,
          width:'400px',
        });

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
