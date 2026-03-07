import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {MemberService} from "../../Services/member.service";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css']
})
export class MemberFormComponent implements OnInit {
  //initialiser la variabke form
  form!: FormGroup;
  constructor(private MS: MemberService ,private router: Router, private activatedRoute: ActivatedRoute) { }

  idcourant!: string;
  ngOnInit() {
    //recuperer la route active
    this.idcourant=this.activatedRoute.snapshot.params['id'];
    //chercher id
    if (this.idcourant ) {
      //if id existe => je suis dans edit
      this.MS.getMemberbyID(this.idcourant).subscribe((Member) => {
        this.form=new FormGroup({
          cin : new FormControl(Member.cin,[Validators.required]),
          name : new FormControl(Member.name,[Validators.required]),
          type : new FormControl(Member.type),
          createDate: new FormControl(Member.createDate)
        })
      })
    }


    //sinon => je suis dans create

    else {
    this.form=new FormGroup({
      cin : new FormControl(null,[Validators.required]),
      name : new FormControl(null,[Validators.required]),
      type : new FormControl(null),
      createDate: new FormControl(null)
    })
  }
  }
  sub() {
    //recup des donnes
    console.log(this.form.value);
    if (this.idcourant) {
      this.MS.updateMember(this.form.value,this.idcourant).subscribe((member) => {
        this.router.navigate(['/']);

      })


    }
    else {
      this.MS.AddMember(this.form.value).subscribe(() => {
        //redirection vers ''
        this.router.navigate(['/']);
      });
    }
  }


}
