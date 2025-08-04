import { Injectable } from '@angular/core';
import { APIService } from '../API/API.service';

@Injectable({
  providedIn: 'root'
})
export class SesionService {

  public color_a : string = '#f99502';
  public color_b : string = '#170c66';

  constructor(private api_serv: APIService,) { }

  setUser( user : any ){
		localStorage.setItem('user', JSON.stringify(user));
	}

  getUserId(){
		if (localStorage.getItem('user')) {
      let user = JSON.parse(localStorage.getItem("user"));
      return user.id;
    }else{
      return null;
    }
	}

  getUserEmail(){
    if (localStorage.getItem('user')) {
      let user = JSON.parse(localStorage.getItem("user"));
      return user.email;
    }else{
      return null;
    }
  }

  getUserRol(){
		if (localStorage.getItem('user')) {
      let user = JSON.parse(localStorage.getItem("user"));
      return user.rol;
      //return 1;
    }else{
      return null;
    }
	}

  getUserNombre(){
		if (localStorage.getItem('user')) {
      let user = JSON.parse(localStorage.getItem("user"));
      return user.nombre;
      //return 'Admin';
    }else{
      return null;
    }
	}

  getUserImagen(){
		if (localStorage.getItem('cfdi_user')) {
      let user = JSON.parse(localStorage.getItem("cfdi_user"));
      return user.logo;
      //return 'assets/img/brand/Logointernowsocial.png';
    }else{
      return null;
    }
	}

  resetSesion(){

    let email = '';
    if(localStorage.getItem('email')){
      email = localStorage.getItem('email');
    }
    let password = '';
    if(localStorage.getItem('pass')){
      password = localStorage.getItem('pass');
    }

    let aviso_privacidad = null;
    if(localStorage.getItem('aviso_privacidad')){
      aviso_privacidad = localStorage.getItem('aviso_privacidad');
    }
    let terminos_condiciones = null;
    if(localStorage.getItem('terminos_condiciones')){
      terminos_condiciones = localStorage.getItem('terminos_condiciones');
    }

		//sessionStorage.removeItem('id');    // localStorage.removeItem('id');

    localStorage.clear();   // localStorage.clear();

    this.api_serv.resetToken();

    localStorage.setItem('email', email);
    localStorage.setItem('pass', password);

    if(aviso_privacidad){
      localStorage.setItem('aviso_privacidad', '1');
    }
    if(terminos_condiciones){
      localStorage.setItem('terminos_condiciones', '1');
    }
	}

  estaAutenticado(): boolean {

    if ( this.api_serv.getToken().length < 2 ) {
      return false;
    }else{
      return true;
    }

    // const expira = Number(localStorage.getItem('expires_in'));
    // const expiraDate = new Date();
    // expiraDate.setTime(expira);

    // if ( expiraDate > new Date() ) {
    //   return true;
    // } else {
    //   return false;
    // }


  }

}
