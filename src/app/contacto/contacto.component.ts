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
    selector: 'contacto-cmp',
    templateUrl: 'contacto.component.html',
    styleUrls: ['./contacto.component.css'],
})


export class ContactoComponent implements OnInit, OnDestroy{
    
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

      nombre  : [this.secion_serv.getUserNombre(), [ Validators.required, Validators.maxLength(250) ]  ],
      //telefono  : ['', [ Validators.required, Validators.compose([Validators.minLength(10),Validators.maxLength(10)]), Validators.pattern('^[0-9]+$') ]  ],   
      email : [this.secion_serv.getUserEmail(), [ Validators.required, Validators.maxLength(100), Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$') ]  ],
      asunto  : ['', [ Validators.required, Validators.maxLength(500) ]  ],       
      mensaje  : ['', [ Validators.required, Validators.maxLength(3000) ]  ],


    }); 

  }

  emailKeyup(){
      let minus = this.myForm.value.email;
      minus = minus.toString().toLowerCase();
      this.myForm.patchValue({email : minus});
  }

  cargarDataMyForm(){

        this.myForm.patchValue({nombre : this.secion_serv.getUserNombre()});
        this.myForm.patchValue({email : this.secion_serv.getUserEmail()});
        this.myForm.patchValue({asunto : ''});
        this.myForm.patchValue({mensaje : ''});
        
        Object.values( this.myForm.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

  }

  get nombreNoValido() {
      return this.myForm.get('nombre').invalid && this.myForm.get('nombre').touched;
  }

  get emailNoValido() {
      return this.myForm.get('email').invalid && this.myForm.get('email').touched;
  }

  get asuntoNoValido() {
      return this.myForm.get('asunto').invalid && this.myForm.get('asunto').touched;
  }

  get mensajeNoValido() {
      return this.myForm.get('mensaje').invalid && this.myForm.get('mensaje').touched;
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

      this.enviarMsj();
      
    }
  }

  enviarMsj(){

      Swal.fire({
        title: '¿Está seguro?',
        text: `Está seguro que desea enviar el mensaje`,
        icon: 'question',
        showConfirmButton: true,
        showCancelButton: true
      }).then( resp => {

          if ( resp.value ) {
 
              var datos= {
                nombre  : this.myForm.value.nombre,
                email  : this.myForm.value.email,
                asunto  : this.myForm.value.asunto,
                mensaje  : this.myForm.value.mensaje
              };

              Swal.fire({
                title: 'Espere',
                text: 'Enviando...',
                icon: 'info',
                allowOutsideClick: false
              });
              Swal.showLoading();

              var that = this;

              this.api_serv.postQuery('emails/comentarios', datos)
              .subscribe({
                next(data : any) {
                  console.log(data);

                  Swal.fire({
                    title: 'Info',
                    text: data.message,
                    icon: 'info',
                  });

                  that.cargarDataMyForm();

                },
                error(msg) {
                  console.log(msg);
                  //console.log(msg.error.error);
                  that.tratarError(msg);

                }
              });

          }

      });
              
  }

  openInExternalBrowser() {
    //const url = 'https://internow.com.mx/';
    const url = 'https://www.cimmyt.org/es/';
    //window.open(url, '_blank');

    // var objeto_window_referencia;
    // var configuracion_ventana = "menubar=yes,location=yes,resizable=yes,scrollbars=yes,status=yes";
    // objeto_window_referencia = window.open(url, "Imagen", configuracion_ventana);

    //var onInApp = window.open(url, '_blank', 'location=no,hidden=yes,closebuttoncaption=Done,toolbar=no');
    window.open(url,"_system");
  }

  openInExternalBrowser2() {
    //const url = 'https://wa.link/dpc5vl';
    //const url = 'whatsapp://send?phone=+527712209763';
    //const url = 'whatsapp://send?phone=527712209763';
    //const url = 'https://wa.me/527712209763';
    const url = 'https://api.whatsapp.com/send/?phone=527712209763&text&type=phone_number&app_absent=0';
    window.open(url,"_system");
    //window.open(url, '_blank');
  }

  title = 'html-to-pdf-angular-application';
  public convetToPDF()
  {
    var data = document.getElementById('contentToConvert');
    html2canvas(data).then(canvas => {
    // Few necessary setting options
    var imgWidth = 208;
    var pageHeight = 295;
    var imgHeight = canvas.height * imgWidth / canvas.width;
    var heightLeft = imgHeight;

    const contentDataURL = canvas.toDataURL('image/png')
    let pdf = new jsPDF('p', 'mm', 'a4'); // A4 size page of PDF
    var position = 0;
    pdf.addImage(contentDataURL, 'PNG', 0, position, imgWidth, imgHeight)
    pdf.save('new-file.pdf'); // Generated PDF
    });
  }

  descargarPdf2(){
        
      var datos= {
      };

      Swal.fire({
        title: 'Espere',
        text: 'Cargando Pdf...',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();

      var that = this;

      this.api_serv.getQuery('pruebas/download_file')
      .subscribe({
        next(data : any) {
          console.log(data);

            const base64Pdf = data.base64_pdf;
            const linkSource = `data:application/pdf;base64,${base64Pdf}`;
            const downloadLink = document.createElement("a");
            const fileName = 'test.pdf';
            downloadLink.href = linkSource;
            downloadLink.download = fileName;
            downloadLink.click();

          Swal.close ();

        },
        error(msg) {
          console.log(msg);
          //console.log(msg.error.error);
          that.tratarError(msg);

        }
      });

          
    }


}
