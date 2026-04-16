import {Component, Inject, OnInit} from '@angular/core';
import {Router} from "@angular/router";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import { EvtService } from 'src/Services/evt.service';

@Component({
  selector: 'app-evt-create',
  templateUrl: './evt-create.component.html',
  styleUrls: ['./evt-create.component.css']
})
export class EvtCreateComponent implements OnInit {
  //forçage de type => boite
  constructor(private  dialogRef : MatDialogRef<EvtCreateComponent>,
    @Inject (MAT_DIALOG_DATA) data: any ,private ES:EvtService,private router:Router) {
    if(data){
    console.log(data);
    //recuperer les donnes a partir du service
    this.ES.GetElementById(data).subscribe((R)=>{
      this.form=new FormGroup({
        id: new FormControl(R.id),
        titre: new FormControl(R.titre, [Validators.required]),
      dateDebut: new FormControl(R.dateDebut),
      dateFin: new FormControl(R.dateFin),
      Lieu: new FormControl(R.Lieu)

    })
    })
    
  }
  
  else{
    this.ngOnInit();
  }
}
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
