import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'FirstApp';
  constructor(private router:Router) {}
  isLoggedIn: boolean = false;

  ngOnInit() {
    this.router.events.subscribe(() => {
      this.isLoggedIn = this.router.url.includes('/login');//vérifier si l'url contient /login pour afficher ou cacher le template
      console.log("isLoggedIn:", this.isLoggedIn);
    });
  }

}
