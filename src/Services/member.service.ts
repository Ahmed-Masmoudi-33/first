import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Member} from "../Models/Member";
import {Observable} from "rxjs";

@Injectable({/*pour dire que ce service est dispo pour etre injecter dan l'app*/
  providedIn: 'root'
})
export class MemberService {
  constructor(private httpClient: HttpClient) { }

  GetAllMembers():Observable<Member[]> {
    //genere une requette http en mode GET
    return this.httpClient.get<Member[]>('http://localhost:3000/Members');

  }
  AddMember(member: Member):void {
    this.httpClient.post<Member[]>('http://localhost:3000/Members', member);
  }
  updateMember(member: Member):void {
    this.httpClient.put<Member[]>('http://localhost:3000/Members', member);
  }
}
