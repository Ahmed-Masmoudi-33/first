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
}
