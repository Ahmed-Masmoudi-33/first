import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Evt} from "../Models/Evt";

@Injectable({
  providedIn: 'root'
})
export class EvtService {

  constructor(private httpClient: HttpClient) { }
  GetAllEvents():Observable<Evt[]>{
    return this.httpClient.get<Evt[]>('http://localhost:3000/Evt');
  }
  AddEvt(evt:Evt):Observable<Evt>{
    return this.httpClient.post<Evt>('http://localhost:3000/Evt',evt);
  }
  GetElementById(id:string):Observable<Evt>{
    return this.httpClient.get<Evt>(`http://localhost:3000/Evt/${id}`);
  }
  UpdateEvt(evt:Evt,id:string):Observable<void>{
    return this.httpClient.put<void>(`http://localhost:3000/Evt/${id}`,evt);
  }
}
