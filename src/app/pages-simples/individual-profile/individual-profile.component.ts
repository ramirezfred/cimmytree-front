import { Component, OnInit, ElementRef, OnDestroy } from '@angular/core';

//Mis imports
import { APIService } from '../../services/API/API.service';
import { HttpClient } from '@angular/common/http';
//import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';

import { SesionService } from '../../services/sesion/sesion.service';

import { Location } from '@angular/common';

//import * as jspdf from 'jspdf';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

declare var $:any;

@Component({
    selector: 'individual-profile-cmp',
    templateUrl: './individual-profile.component.html',
    styleUrls: ['./individual-profile.component.css'],
})

export class IndividualProfileComponent implements OnInit, OnDestroy{
    test : Date = new Date();

    individuo_id : any = null;

    individuo = {
        id: null,
        numero: null,
        utm_a_1: null,
        utm_a_2: null,
        utm_a_3: null,
        utm_b_1: null,
        utm_b_2: null,
        utm_b_3: null,
        utm_zona: null,
        lat: null,
        lng: null,
        diametro_normal: null,
        altura_total: null,
        tipo_area_verde_id: null,
        forma_sitio_id: null,
        condicion_sitio_id: null,
        especie_id: null,
        nivel_afectacion_id: null,
        dominancia_id: null,
        edad_id: null,
        observaciones: null,
        atributos_part: null,
        flag_eliminado: null,
        imagen: null,
        tipo_area_verde: {
            id: null,
            clave: null,
            descripcion: null
        },
        forma_sitio: {
            id: null,
            clave: null,
            descripcion: null
        },
        condicion_sitio: {
            id: null,
            clave: null,
            descripcion: null
        },
        especie: {
            id: null,
            nombre_comun: null,
            nombre_cientifico: null,
            descripcion: null,
            animacion: null,
            imagen: null
        },
        nivel_afectacion: {
            id: null,
            nivel: null,
            porcentaje: null,
            grado: null
        },
        dominancia: {
            id: null,
            clase: null,
            descripcion: null
        },
        edad: {
            id: null,
            clave: null,
            descripcion: null
        },
        c_fitosanitarias: [
            
        ],
        c_follaje: [
            
        ],
        danos_fisicos: [
            
        ],
        otros: [
            
        ]
    };

    rol : any = null;

    show_animacion = true;
    show_imagen = false;

    src_animacion = null;

    constructor(
        private api_serv: APIService,
        private http: HttpClient,
        //private fb: FormBuilder,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private _location: Location,
        private sesion_serv: SesionService,
        
    )
    {
        localStorage.setItem('ruta_login', '0');

        this.activatedRoute.params.subscribe( params => {
          console.log( params['individuo_id'] );

          this.individuo_id = params['individuo_id'];

        });

    }

    checkFullPageBackgroundImage(){
        var $page = $('.full-page');
        var image_src = $page.data('image');

        if(image_src !== undefined){
            var image_container = '<div class="full-page-background" style="background-image: url(' + image_src + ') "/>'
            $page.append(image_container);
        }
    };

    ngOnInit(){

        this.rol = this.sesion_serv.getUserRol();

        this.checkFullPageBackgroundImage();

        setTimeout(function(){
            // after 1000 ms we add the class animated to the login/register card
            $('.card').removeClass('card-hidden');
        }, 700)

        if(this.individuo_id){
            this.getIndividuo();
        }
    }

    ngOnDestroy() {
        // acciones de destrucción
        this.closeModal('#myModalPdf');
        Swal.close ();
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

    getIndividuo(){

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`individuos/${this.individuo_id}`)
      .subscribe({
        next(data : any) {
          console.log(data);

            let obj = data.registro;

            that.individuo = obj;

            // Agrega un parámetro de marca de tiempo para evitar la caché
            const timestamp = new Date().getTime();
            //pdf += `?timestamp=${timestamp}`;

            that.src_animacion = that.individuo.especie.animacion+`?timestamp=${timestamp}`;

            // setTimeout(()=>{
            //     Swal.close ();
            //     setTimeout(()=>{
            //         if(this.individuo.especie.imagen != '' && this.individuo.especie.imagen != null){
            //             this.show_animacion = false;
            //             this.show_imagen = true;   
            //         }
            //     },8000);
            // },2500);

            setTimeout(()=>{
                Swal.close ();
            },100);

            //Swal.close ();

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    sugerirTratmiento(){
        //this.router.navigateByUrl('/tratamientos/sugerir-tratamiento/'+this.individuo.id);

        localStorage.setItem('individuo_id', this.individuo.id);
        setTimeout(()=>{

            this.router.navigateByUrl('/tratamientos/sugerir-tratamiento');
            //this.router.navigate(['/tratamientos', 'sugerir-tratamiento']);

        },20);
        

    }

    reportarDanio(){
      //this.router.navigateByUrl('/tratamientos/sugerir-tratamiento/'+this.individuo.id);

      localStorage.setItem('individuo_id', this.individuo.id);
      setTimeout(()=>{

          this.router.navigateByUrl('/danios/reportar-danio');

      },20);
  
    }

    openModal(modal_id){
        $(modal_id).modal('show');
    }

    closeModal(modal_id){
        $(modal_id).modal('hide');
    }

    openModalPdf(){
        this.openModal("#myModalPdf");
    }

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

        this.closeModal("#myModalPdf");
        Swal.fire({
            title: 'Info',
            text: 'Generando PDF...',
            icon: 'info'
        });
    }

    descargarPdf1(){
        const url = 'https://apitree.internow.com.mx/pdfs/test.pdf';
        window.open(url, '_blank');
    }

    descargarPdf2(){
        
      var datos= {
      };

      Swal.fire({
        title: 'Espere',
        text: 'Cargando...',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();

      var that = this;

      // this.api_serv.getQueryDownload('pruebas/download_file')
      // .subscribe({
      //   next(data : Blob) {
      //     console.log(data);

      //     const blob = new Blob([data], { type: 'application/octet-stream' });
      //     const url = window.URL.createObjectURL(blob);
      //     window.open(url); // Abre una nueva ventana para descargar el archivo

      //     Swal.close ();

      //   },
      //   error(msg) {
      //     console.log(msg);
      //     //console.log(msg.error.error);
      //     that.tratarError(msg);

      //   }
      // });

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

    descargarPdf3(){
        
      var datos= {
      };

      Swal.fire({
        title: 'Espere',
        text: 'Cargando...',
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
            that.printPdf(base64Pdf);


          Swal.close ();

        },
        error(msg) {
          console.log(msg);
          //console.log(msg.error.error);
          that.tratarError(msg);

        }
      });

          
    }

    b64toBlob = (b64Data, contentType='', sliceSize=512) => {
        const byteCharacters = atob(b64Data);
        const byteArrays = [];

        for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
          const slice = byteCharacters.slice(offset, offset + sliceSize);

          const byteNumbers = new Array(slice.length);
          for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
          }

          const byteArray = new Uint8Array(byteNumbers);
          byteArrays.push(byteArray);
        }

        const blob = new Blob(byteArrays, {type: contentType});
        return blob;
    }

    printPdf(your_base64){
        var fileblob = this.b64toBlob(your_base64, 'application/pdf');
        var url = window.URL.createObjectURL(fileblob); 

        let anchor = document.createElement("a");
        anchor.href = url;
        //anchor.target = "_blank"
        const fileName = 'test.pdf';
        anchor.download = fileName;
        anchor.click();

    }


    generarPdf(){

      Swal.fire({
        title: 'Espere',
        text: 'Generando PDF...',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`individuos/${this.individuo.id}/generar/perfil_pdf`)
      .subscribe({
        next(data : any) {
          console.log(data);

            let url = data.url;

            window.open(url, '_blank');

            setTimeout(()=>{
                Swal.close ();
            },100);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    imagenCargada(){
        console.log('Imagen cargada');

        // Swal.close ();
        // this.show_animacion = true;
        // setTimeout(()=>{
        //     if(this.individuo.especie.imagen != '' && this.individuo.especie.imagen != null){
        //         this.show_animacion = false;
        //         this.show_imagen = true;   
        //     }
            
        // },5000);

        if(this.individuo.imagen != '' && this.individuo.imagen != null){
            this.show_animacion = false;
            this.show_imagen = true;   
        }
    }

    
}
