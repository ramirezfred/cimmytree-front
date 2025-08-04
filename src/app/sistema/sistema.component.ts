import { Component, OnInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';

//Mis imports
import { APIService } from '../services/API/API.service';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { FormGroupDirective, NgForm } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router, ActivatedRoute } from '@angular/router';
import { SesionService } from '../services/sesion/sesion.service';

//import { TableData } from '../../lbd/lbd-table/lbd-table.component';

import { DomSanitizer } from '@angular/platform-browser';

import { Location } from '@angular/common';

//import * as jspdf from 'jspdf';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

declare var $:any;

declare interface DataTable {
    headerRow: string[];
    //footerRow: string[];
    dataRows: any[];
}


@Component({
    selector: 'sistema-cmp',
    templateUrl: 'sistema.component.html',
    styleUrls: ['./sistema.component.css'],
})


export class SistemaComponent implements OnInit, OnDestroy{
    
    flag_vista = 1;
    myForm: FormGroup;
    accion : any = null; //0=crear 1=editar

    user_rol = null;

    constructor(
        private api_serv: APIService,
        private http: HttpClient,
        private fb: FormBuilder,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private sanitizer: DomSanitizer,
        private secion_serv: SesionService,
        private _location: Location,
    )
    {
      localStorage.setItem('ruta_login', '0');

      this.crearForm();
      
      this.user_rol  =  this.secion_serv.getUserRol();

    }

  ngOnInit(){

   //this.descargarPdf2();
   
  }

  ngOnDestroy() {
  }

  ngAfterViewInit(){

  }

  tratarError(msg : any){
      //token invalido/ausente o token expiro
      if(msg.status == 400 || msg.status == 401 || msg.status == 404){ 
        Swal.fire({
          title: 'Warning',
          text: msg.error.error,
          icon: 'warning'
        });

        //this.router.navigateByUrl('/login');
      }
      else { 
        Swal.fire({
          title: 'Error',
          text: msg.error.error,
          icon: 'error'
        });
      }

  }

  goBack(){
      this._location.back();
  }

  scroll_to(id_scroll_to): void {

      setTimeout(()=>{
          
        // Hack: Scrolls to top of Page after page view initialized
        let id_scroll = document.getElementById(id_scroll_to);
        if (id_scroll !== null) {
          id_scroll.scrollIntoView();
          id_scroll = null;
        }  

      },350);
  }

  isActive: boolean = false;

  toggleMenu() {
    this.isActive = !this.isActive;
  }

  crearForm() {

    this.myForm = this.fb.group({
      password1  : ['', [ Validators.required, Validators.maxLength(50) ]  ],       
      password2  : ['', [ Validators.required, Validators.maxLength(50) ]  ],
      password3  : ['', [ Validators.required, Validators.maxLength(50) ]  ],
    });

  }

  get password1NoValido() {
    return this.myForm.get('password1').invalid && this.myForm.get('password1').touched;
  }

  get password2NoValido() {
    return this.myForm.get('password2').invalid && this.myForm.get('password2').touched;
  }

  get password3NoValido() {
    const password2 = this.myForm.get('password2').value;
    const password3 = this.myForm.get('password3').value;

    return ( password2 === password3 ) ? false : true;
  }

  cargarDataMyForm(){

        this.myForm.patchValue({password1 : ''});
        this.myForm.patchValue({password2 : ''});
        this.myForm.patchValue({password3 : ''});
        
        Object.values( this.myForm.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

  }

  guardar(): void {
    console.log( this.myForm );

    if (this.myForm.invalid) {

      Swal.fire({
        title: 'Warning',
        text: 'Completa los campos requeridos',
        icon: 'warning'
      });

      return Object.values( this.myForm.controls ).forEach( control => {
        
        if ( control instanceof FormGroup ) {
          Object.values( control.controls ).forEach( control => control.markAsTouched() );
        } else {
          control.markAsTouched();
        }
 
      });
     
    }else{

      if (this.myForm.value.password2 != this.myForm.value.password3) {
        Swal.fire({
          title: 'Warning',
          text: 'Las contraseñas no coinciden.',
          icon: 'warning'
        });  
      }else{
        this.Ingresar();
      }
      
    }
  }

  Ingresar(){

    Swal.fire({
        title: '¿Está seguro?',
        text: `Está seguro que desea actualizar el password`,
        icon: 'question',
        showConfirmButton: true,
        showCancelButton: true
      }).then( resp => {

          if ( resp.value ) {
   
            var datos= {
              email: this.secion_serv.getUserEmail(),
              password: this.myForm.value.password1
            };

            Swal.fire({
              title: 'Espere',
              text: 'Validando...',
              icon: 'info',
              allowOutsideClick: false
            });
            Swal.showLoading();

            var that = this;

            this.api_serv.postQuery('auth/login/web', datos)
            .subscribe({
              next(data : any) {
                console.log(data);
                Swal.close ();
                that.editar();
                
              },
              error(msg) {
                console.log(msg);
                //console.log(msg.error.error);
                //alert(msg.error.error);

                Swal.fire({
                  title: 'Error',
                  text: msg.error.error,
                  icon: 'error'
                });

              }
            });

          }

      });

  }

  editar(): void {

    var datos = {
      password : this.myForm.value.password2,
    };

    Swal.fire({
      title: 'Espere',
      text: 'Ejecutando',
      icon: 'info',
      allowOutsideClick: false
    });
    Swal.showLoading();

    var that = this;

    this.api_serv.putQuery(`usuarios/${ this.secion_serv.getUserId() }`, datos)
    .subscribe({
      next(data : any) {
        console.log(data);

        localStorage.setItem('pass', that.myForm.value.password2);
        
        that.myForm.reset({});
        Swal.fire({
          title: 'Info',
          text: data.message,
          icon: 'info',
        });

      },
      error(msg) {
        console.log(msg);

        that.tratarError(msg);

      }
    });

  }


}
