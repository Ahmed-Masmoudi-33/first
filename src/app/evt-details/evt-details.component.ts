import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Evt } from 'src/Models/Evt';

@Component({
  selector: 'app-evt-details',
  templateUrl: './evt-details.component.html',
  styleUrls: ['./evt-details.component.css']
})
export class EvtDetailsComponent{
  
  constructor(private  dialogRef : MatDialogRef<EvtDetailsComponent>,@Inject (MAT_DIALOG_DATA) public event: Evt) { }



  
    close() {
    this.dialogRef.close();
  }

}
