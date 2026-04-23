import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  

  // les fonctions qui generent des JWT
    // vers le cloud 

  constructor(private afAuth: AngularFireAuth) {

  }
  signInWithEmailAndPassword(email: string, password: string)
  {
    return this.afAuth.signInWithEmailAndPassword(email, password);
  }
  signOut() {
    return this.afAuth.signOut();
  }
  // 🔐 Returns true if user is logged in, false otherwise
  isAuthenticated(): Observable<boolean> {
    return this.afAuth.authState.pipe(
      map(user => !!user) // convert user/null → true/false
    );
  }
  
}
