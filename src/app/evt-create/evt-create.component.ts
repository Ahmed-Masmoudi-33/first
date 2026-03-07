import {Component, OnInit} from '@angular/core';
import {Router} from "@angular/router";
import {MatDialog, MatDialogRef} from "@angular/material/dialog";
import {FormControl, FormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-evt-create',
  templateUrl: './evt-create.component.html',
  styleUrls: ['./evt-create.component.css']
})
export class EvtCreateComponent implements OnInit {
  //forçage de typr => boite
  constructor(private  dialogRef : MatDialogRef<EvtCreateComponent> ) {}
  //declaration de form
  form!: FormGroup;
  //init on form
  ngOnInit() {
    this.form=new FormGroup({
      titre: new FormControl(null, [Validators.required]),
      dateDebut: new FormControl(null),
      dateFin: new FormControl(null),
      Lieu: new FormControl(null),


    })

  }
  save() {
    this.dialogRef.close(this.form.value);
  }

  close() {
    this.dialogRef.close();
  }

}
