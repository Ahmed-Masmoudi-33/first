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
  AddMember(member: Member):Observable <void> {
    return this.httpClient.post<void>('http://localhost:3000/Members', member);
  }
  updateMember(member: Member,id:string):Observable <void> {
    return this.httpClient.put<void>(`http://localhost:3000/Members/${id}`, member);
  }
  //patch modifie juste un ou deux elements du member non toute le member comme put
  updateMember2(type:String,id:string):Observable <void> {
    return this.httpClient.patch<void>(`http://localhost:3000/Members/${id}`, {Type:type,name:'member2'});
  }
  deleteMember(id: String):Observable<void> {
    return this.httpClient.delete<void>(`http://localhost:3000/Members/${id}`);
  }
  getMemberbyID(id:String):Observable<Member>{
    return this.httpClient.get<Member>(`http://localhost:3000/Members/${id}`);
  }
}
