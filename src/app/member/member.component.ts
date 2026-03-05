import {Component, OnInit} from '@angular/core';
import {Member} from "../../Models/Member";
import {HttpClient} from "@angular/common/http";
import {MemberService} from "../../Services/member.service";
import {MatTableDataSource} from "@angular/material/table";

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent implements OnInit {
  //ingection  de dependence
  constructor(private MS: MemberService) { }
  //declarer le tableau
  dataSource:Member[]=[]
  displayedColumns : string [] = [ 'id' , 'cin' , 'name' , 'type','createDate' ,'action'];
  ngOnInit () {
    //appeler le service et attendre la reponse
    this.MS.GetAllMembers().subscribe((data) => {this.dataSource = data})

  }
  delete(id: String) {
    this.MS.deleteMember(id).subscribe((res) => {
      //recuperer le contenu actualise de la base
      this.MS.GetAllMembers().subscribe((data) => {this.dataSource = data})
    })
  }

}
