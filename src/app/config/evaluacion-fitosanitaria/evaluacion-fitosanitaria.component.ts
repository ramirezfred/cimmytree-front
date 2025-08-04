import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';

//Mis imports
import { APIService } from '../../services/API/API.service';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import Swal from 'sweetalert2';

import { DomSanitizer } from '@angular/platform-browser';

import { Location } from '@angular/common';

declare var $: any;

declare interface TableData {
    headerRow: string[];
    dataRows: any[];
}

@Component({
    selector: 'evaluacion-fitosanitaria-cmp',
    templateUrl: 'evaluacion-fitosanitaria.component.html',
    styleUrls: ['./evaluacion-fitosanitaria.component.css'],
})

export class EvaluacionFitosanitariaComponent implements OnInit {

    selectObj : any = null;
    selectObjIndex : number = null;

    flag_vista = 1;
    flag_form = 1;

    accion : any = null; //0=crear 1=editar

    //tipos_areas_verdes
    public tableData1: TableData;
    public listado1: any = [];
    myForm1: FormGroup;
    initTab1 = false;

    //formas_sitios
    public tableData2: TableData;
    public listado2: any = [];
    myForm2: FormGroup;
    initTab2 = false;

    //condiciones_sitios
    public tableData3: TableData;
    public listado3: any = [];
    myForm3: FormGroup;
    initTab3 = false;

    //niveles_afectacion
    public tableData4: TableData;
    public listado4: any = [];
    myForm4: FormGroup;
    initTab4 = false;

    //dominancias
    public tableData5: TableData;
    public listado5: any = [];
    myForm5: FormGroup;
    initTab5 = false;

    //edades
    public tableData6: TableData;
    public listado6: any = [];
    myForm6: FormGroup;
    initTab6 = false;

    //condiciones_fitosanitarias
    public tableData7: TableData;
    public listado7: any = [];
    myForm7: FormGroup;
    initTab7 = false;

    //condiciones_follaje
    public tableData8: TableData;
    public listado8: any = [];
    myForm8: FormGroup;
    initTab8 = false;

    //danos_fisicos
    public tableData9: TableData;
    public listado9: any = [];
    myForm9: FormGroup;
    initTab9 = false;

    //otros
    public tableData10: TableData;
    public listado10: any = [];
    myForm10: FormGroup;
    initTab10 = false;

    //especies_arboles
    public tableData11: TableData;
    public listado11: any = [];
    myForm11: FormGroup;
    initTab11 = false;

    public previsualizacion: string;
    public archivos: any = [];
    imagen : any = null;
    @ViewChild('canvas') canvas: ElementRef;
    @ViewChild('canvasPin1') canvasPin1: ElementRef;
    @ViewChild('canvasPin2') canvasPin2: ElementRef;
    @ViewChild('canvasPin3') canvasPin3: ElementRef;
    @ViewChild('canvasPin4') canvasPin4: ElementRef;
    @ViewChild('canvasPin5') canvasPin5: ElementRef;

    imgBase64Pin1 = '';
    imgBase64Pin2 = '';
    imgBase64Pin3 = '';
    imgBase64Pin4 = '';
    imgBase64Pin5 = '';

    public previsualizacion2: string;
    public archivos2: any = [];
    imagen2 : any = null;


    constructor(
        private api_serv: APIService,
        private http: HttpClient,
        private fb: FormBuilder,
        private sanitizer: DomSanitizer,
        private _location: Location,
    )
    {
        localStorage.setItem('ruta_login', '0');

        this.crearForm1(0);
        this.crearForm2(0);
        this.crearForm3(0);
        this.crearForm4(0);
        this.crearForm5(0);
        this.crearForm6(0);
        this.crearForm7(0);
        this.crearForm8(0);
        this.crearForm9(0);
        this.crearForm10(0);
        this.crearForm11(0);

    }

    ngOnInit() {

        this.tableData1 = {
            headerRow: [ 'Clave', 'Descripción', 'Actions'],
            dataRows: []
        };

        this.tableData2 = {
            headerRow: [ 'Clave', 'Descripción', 'Actions'],
            dataRows: []
        };

        this.tableData3 = {
            headerRow: [ 'Clave', 'Descripción', 'Actions'],
            dataRows: []
        };

        this.tableData4 = {
            headerRow: [ 'Nivel', '% en copa', 'Grado', 'Actions'],
            dataRows: []
        };

        this.tableData5 = {
            headerRow: [ 'Clase', 'Descripción', 'Actions'],
            dataRows: []
        };

        this.tableData6 = {
            headerRow: [ 'Clave', 'Descripción', 'Actions'],
            dataRows: []
        };

        this.tableData7 = {
            headerRow: [ 'Clave', 'Descripción', 'Actions'],
            dataRows: []
        };

        this.tableData8 = {
            headerRow: [ 'Clave', 'Descripción', 'Actions'],
            dataRows: []
        };

        this.tableData9 = {
            headerRow: [ 'Clave', 'Descripción', 'Actions'],
            dataRows: []
        };

        this.tableData10 = {
            headerRow: [ 'Clave', 'Descripción', 'Actions'],
            dataRows: []
        };

        this.tableData11 = {
            headerRow: [ 'Nombre común', 'Nombre científico', 'Actions'],
            dataRows: []
        };

        this.initTab(11);
        
    }

    ngAfterViewInit(){
        // Init Tooltips
        //$('[rel="tooltip"]').tooltip();

    }


    tratarError(msg : any){
        //token invalido/ausente o token expiro
        if(msg.status == 400 || msg.status == 401){ 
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

    initTab(tab){

        if(tab == 1 && this.initTab1 == false){
            this.initTab1 = true;
            this.getLista1();
        }else if(tab == 2 && this.initTab2 == false){
            this.initTab2 = true;
            this.getLista2();
        }else if(tab == 3 && this.initTab3 == false){
            this.initTab3 = true;
            this.getLista3();
        }else if(tab == 4 && this.initTab4 == false){
            this.initTab4 = true;
            this.getLista4();
        }else if(tab == 5 && this.initTab5 == false){
            this.initTab5 = true;
            this.getLista5();
        }else if(tab == 6 && this.initTab6 == false){
            this.initTab6 = true;
            this.getLista6();
        }else if(tab == 7 && this.initTab7 == false){
            this.initTab7 = true;
            this.getLista7();
        }else if(tab == 8 && this.initTab8 == false){
            this.initTab8 = true;
            this.getLista8();
        }else if(tab == 9 && this.initTab9 == false){
            this.initTab9 = true;
            this.getLista9();
        }else if(tab == 10 && this.initTab10 == false){
            this.initTab10 = true;
            this.getLista10();
        }else if(tab == 11 && this.initTab11 == false){
            this.initTab11 = true;
            this.getLista11();
        }

    }

    atras(): void {
        this.selectObj = null;
        this.selectObjIndex = null;
        this.flag_vista = 1;

        this.scroll_to('id_scroll');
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

    //tipos_areas_verdes
    getLista1(){

      this.listado1 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`tipos_areas_verdes`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado1 = data.coleccion;
          Swal.close ();

          if(that.listado1.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData1.dataRows = that.listado1;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear1(): void {
        this.accion = 0;
        this.crearForm1(0);

        this.flag_vista = 2;
        this.flag_form = 1;

        this.scroll_to('id_scroll');
    }

    aEditar1(item, index: number): void {
        this.accion = 1;
        this.crearForm1(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm1.patchValue({clave : this.selectObj.clave});
        this.myForm1.patchValue({descripcion : this.selectObj.descripcion});

        this.flag_vista = 2;
        this.flag_form = 1;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm1(accion : number = 0) {

        this.accion = accion;
        this.myForm1 = this.fb.group({

          clave  : ['', [ Validators.required, Validators.min(1) ]  ],
          descripcion  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          
        }); 
      
    }

    cargarDataMyForm1(){

        this.myForm1.patchValue({clave : ''});
        this.myForm1.patchValue({descripcion : ''});
        
        Object.values( this.myForm1.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get claveNoValido1() {
        return this.myForm1.get('clave').invalid && this.myForm1.get('clave').touched;
    }

    get descripcionNoValido1() {
        return this.myForm1.get('descripcion').invalid && this.myForm1.get('descripcion').touched;
    }

    guardar1(): void {
        console.log( this.myForm1 );

        if (this.myForm1.invalid) {

            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
              icon: 'warning'
            });

          return Object.values( this.myForm1.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear1();
          }else if (this.accion == 1) {
            this.editar1();
          }
          
        }
    }

    crear1(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm1.value.clave,
                  descripcion  : this.myForm1.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('tipos_areas_verdes', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData1.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar1(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm1.value.clave,
                  descripcion  : this.myForm1.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`tipos_areas_verdes/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData1.dataRows.length; ++i) {
                      if(that.tableData1.dataRows[i].id == that.selectObj.id){
                        that.tableData1.dataRows[i].clave = that.myForm1.value.clave;
                        that.tableData1.dataRows[i].descripcion = that.myForm1.value.descripcion;
                      }
                    }

                    that.atras();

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

    aEliminar1(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar1();

    }

    eliminar1(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.clave }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`tipos_areas_verdes/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData1.dataRows.length; ++i) {
                      if(that.tableData1.dataRows[i].id == that.selectObj.id){
                        that.tableData1.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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

    //formas_sitios
    getLista2(){

      this.listado2 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`formas_sitios`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado2 = data.coleccion;
          Swal.close ();

          if(that.listado2.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData2.dataRows = that.listado2;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear2(): void {
        this.accion = 0;
        this.crearForm2(0);

        this.flag_vista = 2;
        this.flag_form = 2;

        this.scroll_to('id_scroll');
    }

    aEditar2(item, index: number): void {
        this.accion = 1;
        this.crearForm2(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm2.patchValue({clave : this.selectObj.clave});
        this.myForm2.patchValue({descripcion : this.selectObj.descripcion});

        this.flag_vista = 2;
        this.flag_form = 2;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm2(accion : number = 0) {

        this.accion = accion;
        this.myForm2 = this.fb.group({

          clave  : ['', [ Validators.required, Validators.min(1) ]  ],
          descripcion  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          
        }); 
      
    }

    cargarDataMyForm2(){

        this.myForm2.patchValue({clave : ''});
        this.myForm2.patchValue({descripcion : ''});
        
        Object.values( this.myForm2.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get claveNoValido2() {
        return this.myForm2.get('clave').invalid && this.myForm2.get('clave').touched;
    }

    get descripcionNoValido2() {
        return this.myForm2.get('descripcion').invalid && this.myForm2.get('descripcion').touched;
    }

    guardar2(): void {
        console.log( this.myForm2 );

        if (this.myForm2.invalid) {

            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
              icon: 'warning'
            });

          return Object.values( this.myForm2.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear2();
          }else if (this.accion == 1) {
            this.editar2();
          }
          
        }
    }

    crear2(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm2.value.clave,
                  descripcion  : this.myForm2.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('formas_sitios', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData2.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar2(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm2.value.clave,
                  descripcion  : this.myForm2.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`formas_sitios/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData2.dataRows.length; ++i) {
                      if(that.tableData2.dataRows[i].id == that.selectObj.id){
                        that.tableData2.dataRows[i].clave = that.myForm2.value.clave;
                        that.tableData2.dataRows[i].descripcion = that.myForm2.value.descripcion;
                      }
                    }

                    that.atras();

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

    aEliminar2(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar2();

    }

    eliminar2(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.clave }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`formas_sitios/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData2.dataRows.length; ++i) {
                      if(that.tableData2.dataRows[i].id == that.selectObj.id){
                        that.tableData2.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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

    //condiciones_sitios
    getLista3(){

      this.listado3 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`condiciones_sitios`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado3 = data.coleccion;
          Swal.close ();

          if(that.listado3.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData3.dataRows = that.listado3;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear3(): void {
        this.accion = 0;
        this.crearForm3(0);

        this.flag_vista = 2;
        this.flag_form = 3;

        this.scroll_to('id_scroll');
    }

    aEditar3(item, index: number): void {
        this.accion = 1;
        this.crearForm3(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm3.patchValue({clave : this.selectObj.clave});
        this.myForm3.patchValue({descripcion : this.selectObj.descripcion});

        this.flag_vista = 2;
        this.flag_form = 3;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm3(accion : number = 0) {

        this.accion = accion;
        this.myForm3 = this.fb.group({

          clave  : ['', [ Validators.required, Validators.maxLength(40) ]  ],
          descripcion  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          
        }); 
      
    }

    cargarDataMyForm3(){

        this.myForm3.patchValue({clave : ''});
        this.myForm3.patchValue({descripcion : ''});
        
        Object.values( this.myForm3.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get claveNoValido3() {
        return this.myForm3.get('clave').invalid && this.myForm3.get('clave').touched;
    }

    get descripcionNoValido3() {
        return this.myForm3.get('descripcion').invalid && this.myForm3.get('descripcion').touched;
    }

    guardar3(): void {
        console.log( this.myForm3 );

        if (this.myForm3.invalid) {

            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
              icon: 'warning'
            });

          return Object.values( this.myForm3.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear3();
          }else if (this.accion == 1) {
            this.editar3();
          }
          
        }
    }

    crear3(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm3.value.clave,
                  descripcion  : this.myForm3.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('condiciones_sitios', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData3.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar3(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm3.value.clave,
                  descripcion  : this.myForm3.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`condiciones_sitios/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData3.dataRows.length; ++i) {
                      if(that.tableData3.dataRows[i].id == that.selectObj.id){
                        that.tableData3.dataRows[i].clave = that.myForm3.value.clave;
                        that.tableData3.dataRows[i].descripcion = that.myForm3.value.descripcion;
                      }
                    }

                    that.atras();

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

    aEliminar3(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar3();

    }

    eliminar3(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.clave }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`condiciones_sitios/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData3.dataRows.length; ++i) {
                      if(that.tableData3.dataRows[i].id == that.selectObj.id){
                        that.tableData3.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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

    //niveles_afectacion
    getLista4(){

      this.listado4 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`niveles_afectacion`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado4 = data.coleccion;
          Swal.close ();

          if(that.listado4.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData4.dataRows = that.listado4;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear4(): void {
        this.accion = 0;
        this.crearForm4(0);

        this.flag_vista = 2;
        this.flag_form = 4;

        this.scroll_to('id_scroll');
    }

    aEditar4(item, index: number): void {
        this.accion = 1;
        this.crearForm4(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm4.patchValue({nivel : this.selectObj.nivel});
        this.myForm4.patchValue({porcentaje : this.selectObj.porcentaje});
        this.myForm4.patchValue({grado : this.selectObj.grado});

        this.flag_vista = 2;
        this.flag_form = 4;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm4(accion : number = 0) {

        this.accion = accion;
        this.myForm4 = this.fb.group({

          nivel  : ['', [ Validators.required, Validators.min(0) ]  ],
          porcentaje  : ['', [ Validators.required, Validators.maxLength(40) ]  ],
          grado  : ['', [ Validators.required, Validators.maxLength(40) ]  ],
          
        }); 
      
    }

    cargarDataMyForm4(){

        this.myForm4.patchValue({nivel : ''});
        this.myForm4.patchValue({porcentaje : ''});
        this.myForm4.patchValue({grado : ''});
        
        Object.values( this.myForm4.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get nivelNoValido4() {
        return this.myForm4.get('nivel').invalid && this.myForm4.get('nivel').touched;
    }

    get porcentajeNoValido4() {
        return this.myForm4.get('porcentaje').invalid && this.myForm4.get('porcentaje').touched;
    }

    get gradoNoValido4() {
        return this.myForm4.get('grado').invalid && this.myForm4.get('grado').touched;
    }

    guardar4(): void {
        console.log( this.myForm4 );

        if (this.myForm4.invalid) {

            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
              icon: 'warning'
            });

          return Object.values( this.myForm4.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear4();
          }else if (this.accion == 1) {
            this.editar4();
          }
          
        }
    }

    crear4(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  nivel  : this.myForm4.value.nivel,
                  porcentaje  : this.myForm4.value.porcentaje,
                  grado  : this.myForm4.value.grado
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('niveles_afectacion', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData4.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar4(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  nivel  : this.myForm4.value.nivel,
                  porcentaje  : this.myForm4.value.porcentaje,
                  grado  : this.myForm4.value.grado
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`niveles_afectacion/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData4.dataRows.length; ++i) {
                      if(that.tableData4.dataRows[i].id == that.selectObj.id){
                        that.tableData4.dataRows[i].nivel = that.myForm4.value.nivel;
                        that.tableData4.dataRows[i].porcentaje = that.myForm4.value.porcentaje;
                        that.tableData4.dataRows[i].grado = that.myForm4.value.grado;
                      }
                    }

                    that.atras();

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

    aEliminar4(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar4();

    }

    eliminar4(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.nivel }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`niveles_afectacion/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData4.dataRows.length; ++i) {
                      if(that.tableData4.dataRows[i].id == that.selectObj.id){
                        that.tableData4.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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

    //dominancias
    getLista5(){

      this.listado5 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`dominancias`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado5 = data.coleccion;
          Swal.close ();

          if(that.listado5.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData5.dataRows = that.listado5;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear5(): void {
        this.accion = 0;
        this.crearForm5(0);

        this.flag_vista = 2;
        this.flag_form = 5;

        this.scroll_to('id_scroll');
    }

    aEditar5(item, index: number): void {
        this.accion = 1;
        this.crearForm5(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm5.patchValue({clase : this.selectObj.clase});
        this.myForm5.patchValue({descripcion : this.selectObj.descripcion});

        this.flag_vista = 2;
        this.flag_form = 5;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm5(accion : number = 0) {

        this.accion = accion;
        this.myForm5 = this.fb.group({

          clase  : ['', [ Validators.required, Validators.maxLength(40) ]  ],
          descripcion  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          
        }); 
      
    }

    cargarDataMyForm5(){

        this.myForm5.patchValue({clase : ''});
        this.myForm5.patchValue({descripcion : ''});
        
        Object.values( this.myForm5.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get claseNoValido5() {
        return this.myForm5.get('clase').invalid && this.myForm5.get('clase').touched;
    }

    get descripcionNoValido5() {
        return this.myForm5.get('descripcion').invalid && this.myForm5.get('descripcion').touched;
    }

    guardar5(): void {
        console.log( this.myForm5 );

        if (this.myForm5.invalid) {

            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
              icon: 'warning'
            });

          return Object.values( this.myForm5.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear5();
          }else if (this.accion == 1) {
            this.editar5();
          }
          
        }
    }

    crear5(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clase  : this.myForm5.value.clase,
                  descripcion  : this.myForm5.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('dominancias', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData5.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar5(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clase  : this.myForm5.value.clase,
                  descripcion  : this.myForm5.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`dominancias/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData5.dataRows.length; ++i) {
                      if(that.tableData5.dataRows[i].id == that.selectObj.id){
                        that.tableData5.dataRows[i].clase = that.myForm5.value.clase;
                        that.tableData5.dataRows[i].descripcion = that.myForm5.value.descripcion;
                      }
                    }

                    that.atras();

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

    aEliminar5(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar5();

    }

    eliminar5(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.clase }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`dominancias/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData5.dataRows.length; ++i) {
                      if(that.tableData5.dataRows[i].id == that.selectObj.id){
                        that.tableData5.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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

    //edades
    getLista6(){

      this.listado6 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`edades`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado6 = data.coleccion;
          Swal.close ();

          if(that.listado6.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData6.dataRows = that.listado6;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear6(): void {
        this.accion = 0;
        this.crearForm6(0);

        this.flag_vista = 2;
        this.flag_form = 6;

        this.scroll_to('id_scroll');
    }

    aEditar6(item, index: number): void {
        this.accion = 1;
        this.crearForm6(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm6.patchValue({clave : this.selectObj.clave});
        this.myForm6.patchValue({descripcion : this.selectObj.descripcion});

        this.flag_vista = 2;
        this.flag_form = 6;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm6(accion : number = 0) {

        this.accion = accion;
        this.myForm6 = this.fb.group({

          clave  : ['', [ Validators.required, Validators.maxLength(40) ]  ],
          descripcion  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          
        }); 
      
    }

    cargarDataMyForm6(){

        this.myForm6.patchValue({clave : ''});
        this.myForm6.patchValue({descripcion : ''});
        
        Object.values( this.myForm6.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get claveNoValido6() {
        return this.myForm6.get('clave').invalid && this.myForm6.get('clave').touched;
    }

    get descripcionNoValido6() {
        return this.myForm6.get('descripcion').invalid && this.myForm6.get('descripcion').touched;
    }

    guardar6(): void {
        console.log( this.myForm6 );

        if (this.myForm6.invalid) {

            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
              icon: 'warning'
            });

          return Object.values( this.myForm6.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear6();
          }else if (this.accion == 1) {
            this.editar6();
          }
          
        }
    }

    crear6(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm6.value.clave,
                  descripcion  : this.myForm6.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('edades', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData6.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar6(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm6.value.clave,
                  descripcion  : this.myForm6.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`edades/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData6.dataRows.length; ++i) {
                      if(that.tableData6.dataRows[i].id == that.selectObj.id){
                        that.tableData6.dataRows[i].clave = that.myForm6.value.clave;
                        that.tableData6.dataRows[i].descripcion = that.myForm6.value.descripcion;
                      }
                    }

                    that.atras();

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

    aEliminar6(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar6();

    }

    eliminar6(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.clave }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`edades/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData6.dataRows.length; ++i) {
                      if(that.tableData6.dataRows[i].id == that.selectObj.id){
                        that.tableData6.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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

    //condiciones_fitosanitarias
    getLista7(){

      this.listado7 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`condiciones_fitosanitarias`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado7 = data.coleccion;
          Swal.close ();

          if(that.listado7.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData7.dataRows = that.listado7;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear7(): void {
        this.accion = 0;
        this.crearForm7(0);

        this.flag_vista = 2;
        this.flag_form = 7;

        this.scroll_to('id_scroll');
    }

    aEditar7(item, index: number): void {
        this.accion = 1;
        this.crearForm7(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm7.patchValue({clave : this.selectObj.clave});
        this.myForm7.patchValue({descripcion : this.selectObj.descripcion});

        this.flag_vista = 2;
        this.flag_form = 7;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm7(accion : number = 0) {

        this.accion = accion;
        this.myForm7 = this.fb.group({

          clave  : ['', [ Validators.required, Validators.maxLength(40) ]  ],
          descripcion  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          
        }); 
      
    }

    cargarDataMyForm7(){

        this.myForm7.patchValue({clave : ''});
        this.myForm7.patchValue({descripcion : ''});
        
        Object.values( this.myForm7.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get claveNoValido7() {
        return this.myForm7.get('clave').invalid && this.myForm7.get('clave').touched;
    }

    get descripcionNoValido7() {
        return this.myForm7.get('descripcion').invalid && this.myForm7.get('descripcion').touched;
    }

    guardar7(): void {
        console.log( this.myForm7 );

        if (this.myForm7.invalid) {

            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
              icon: 'warning'
            });

          return Object.values( this.myForm7.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear7();
          }else if (this.accion == 1) {
            this.editar7();
          }
          
        }
    }

    crear7(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm7.value.clave,
                  descripcion  : this.myForm7.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('condiciones_fitosanitarias', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData7.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar7(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm7.value.clave,
                  descripcion  : this.myForm7.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`condiciones_fitosanitarias/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData7.dataRows.length; ++i) {
                      if(that.tableData7.dataRows[i].id == that.selectObj.id){
                        that.tableData7.dataRows[i].clave = that.myForm7.value.clave;
                        that.tableData7.dataRows[i].descripcion = that.myForm7.value.descripcion;
                      }
                    }

                    that.atras();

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

    aEliminar7(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar7();

    }

    eliminar7(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.clave }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`condiciones_fitosanitarias/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData7.dataRows.length; ++i) {
                      if(that.tableData7.dataRows[i].id == that.selectObj.id){
                        that.tableData7.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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

    //condiciones_follaje
    getLista8(){

      this.listado8 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`condiciones_follaje`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado8 = data.coleccion;
          Swal.close ();

          if(that.listado8.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData8.dataRows = that.listado8;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear8(): void {
        this.accion = 0;
        this.crearForm8(0);

        this.flag_vista = 2;
        this.flag_form = 8;

        this.scroll_to('id_scroll');
    }

    aEditar8(item, index: number): void {
        this.accion = 1;
        this.crearForm8(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm8.patchValue({clave : this.selectObj.clave});
        this.myForm8.patchValue({descripcion : this.selectObj.descripcion});

        this.flag_vista = 2;
        this.flag_form = 8;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm8(accion : number = 0) {

        this.accion = accion;
        this.myForm8 = this.fb.group({

          clave  : ['', [ Validators.required, Validators.maxLength(40) ]  ],
          descripcion  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          
        }); 
      
    }

    cargarDataMyForm8(){

        this.myForm8.patchValue({clave : ''});
        this.myForm8.patchValue({descripcion : ''});
        
        Object.values( this.myForm8.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get claveNoValido8() {
        return this.myForm8.get('clave').invalid && this.myForm8.get('clave').touched;
    }

    get descripcionNoValido8() {
        return this.myForm8.get('descripcion').invalid && this.myForm8.get('descripcion').touched;
    }

    guardar8(): void {
        console.log( this.myForm8 );

        if (this.myForm8.invalid) {

            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
              icon: 'warning'
            });

          return Object.values( this.myForm8.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear8();
          }else if (this.accion == 1) {
            this.editar8();
          }
          
        }
    }

    crear8(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm8.value.clave,
                  descripcion  : this.myForm8.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('condiciones_follaje', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData8.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar8(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm8.value.clave,
                  descripcion  : this.myForm8.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`condiciones_follaje/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData8.dataRows.length; ++i) {
                      if(that.tableData8.dataRows[i].id == that.selectObj.id){
                        that.tableData8.dataRows[i].clave = that.myForm8.value.clave;
                        that.tableData8.dataRows[i].descripcion = that.myForm8.value.descripcion;
                      }
                    }

                    that.atras();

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

    aEliminar8(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar8();

    }

    eliminar8(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.clave }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`condiciones_follaje/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData8.dataRows.length; ++i) {
                      if(that.tableData8.dataRows[i].id == that.selectObj.id){
                        that.tableData8.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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

    //danos_fisicos
    getLista9(){

      this.listado9 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`danos_fisicos`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado9 = data.coleccion;
          Swal.close ();

          if(that.listado9.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData9.dataRows = that.listado9;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear9(): void {
        this.accion = 0;
        this.crearForm9(0);

        this.flag_vista = 2;
        this.flag_form = 9;

        this.scroll_to('id_scroll');
    }

    aEditar9(item, index: number): void {
        this.accion = 1;
        this.crearForm9(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm9.patchValue({clave : this.selectObj.clave});
        this.myForm9.patchValue({descripcion : this.selectObj.descripcion});

        this.flag_vista = 2;
        this.flag_form = 9;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm9(accion : number = 0) {

        this.accion = accion;
        this.myForm9 = this.fb.group({

          clave  : ['', [ Validators.required, Validators.maxLength(40) ]  ],
          descripcion  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          
        }); 
      
    }

    cargarDataMyForm9(){

        this.myForm9.patchValue({clave : ''});
        this.myForm9.patchValue({descripcion : ''});
        
        Object.values( this.myForm9.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get claveNoValido9() {
        return this.myForm9.get('clave').invalid && this.myForm9.get('clave').touched;
    }

    get descripcionNoValido9() {
        return this.myForm9.get('descripcion').invalid && this.myForm9.get('descripcion').touched;
    }

    guardar9(): void {
        console.log( this.myForm9 );

        if (this.myForm9.invalid) {

            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
              icon: 'warning'
            });

          return Object.values( this.myForm9.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear9();
          }else if (this.accion == 1) {
            this.editar9();
          }
          
        }
    }

    crear9(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm9.value.clave,
                  descripcion  : this.myForm9.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('danos_fisicos', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData9.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar9(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm9.value.clave,
                  descripcion  : this.myForm9.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`danos_fisicos/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData9.dataRows.length; ++i) {
                      if(that.tableData9.dataRows[i].id == that.selectObj.id){
                        that.tableData9.dataRows[i].clave = that.myForm9.value.clave;
                        that.tableData9.dataRows[i].descripcion = that.myForm9.value.descripcion;
                      }
                    }

                    that.atras();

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

    aEliminar9(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar9();

    }

    eliminar9(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.clave }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`danos_fisicos/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData9.dataRows.length; ++i) {
                      if(that.tableData9.dataRows[i].id == that.selectObj.id){
                        that.tableData9.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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

    //otros
    getLista10(){

      this.listado10 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`otros`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado10 = data.coleccion;
          Swal.close ();

          if(that.listado10.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData10.dataRows = that.listado10;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear10(): void {
        this.accion = 0;
        this.crearForm10(0);

        this.flag_vista = 2;
        this.flag_form = 10;

        this.scroll_to('id_scroll');
    }

    aEditar10(item, index: number): void {
        this.accion = 1;
        this.crearForm10(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm10.patchValue({clave : this.selectObj.clave});
        this.myForm10.patchValue({descripcion : this.selectObj.descripcion});

        this.flag_vista = 2;
        this.flag_form = 10;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm10(accion : number = 0) {

        this.accion = accion;
        this.myForm10 = this.fb.group({

          clave  : ['', [ Validators.required, Validators.maxLength(40) ]  ],
          descripcion  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          
        }); 
      
    }

    cargarDataMyForm10(){

        this.myForm10.patchValue({clave : ''});
        this.myForm10.patchValue({descripcion : ''});
        
        Object.values( this.myForm10.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get claveNoValido10() {
        return this.myForm10.get('clave').invalid && this.myForm10.get('clave').touched;
    }

    get descripcionNoValido10() {
        return this.myForm10.get('descripcion').invalid && this.myForm10.get('descripcion').touched;
    }

    guardar10(): void {
        console.log( this.myForm10 );

        if (this.myForm10.invalid) {

            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
              icon: 'warning'
            });

          return Object.values( this.myForm10.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear10();
          }else if (this.accion == 1) {
            this.editar10();
          }
          
        }
    }

    crear10(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm10.value.clave,
                  descripcion  : this.myForm10.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('otros', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData10.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar10(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  clave  : this.myForm10.value.clave,
                  descripcion  : this.myForm10.value.descripcion
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`otros/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData10.dataRows.length; ++i) {
                      if(that.tableData10.dataRows[i].id == that.selectObj.id){
                        that.tableData10.dataRows[i].clave = that.myForm10.value.clave;
                        that.tableData10.dataRows[i].descripcion = that.myForm10.value.descripcion;
                      }
                    }

                    that.atras();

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

    aEliminar10(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar10();

    }

    eliminar10(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.clave }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`otros/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData10.dataRows.length; ++i) {
                      if(that.tableData10.dataRows[i].id == that.selectObj.id){
                        that.tableData10.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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


    //especies_arboles
    getLista11(){

      this.listado11 = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`especies_arboles`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado11 = data.coleccion;
          Swal.close ();

          if(that.listado11.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.tableData11.dataRows = that.listado11;

          setTimeout(()=>{
              // Init Tooltips
              $('[rel="tooltip"]').tooltip();
          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear11(): void {
        this.accion = 0;
        this.crearForm11(0);

        this.previsualizacion = '';

        this.flag_vista = 2;
        this.flag_form = 11;

        this.scroll_to('id_scroll');
    }

    aEditar11(item, index: number): void {
        this.accion = 1;
        this.crearForm11(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        this.myForm11.patchValue({nombre_comun : this.selectObj.nombre_comun});
        this.myForm11.patchValue({nombre_cientifico : this.selectObj.nombre_cientifico});
        this.myForm11.patchValue({descripcion : this.selectObj.descripcion});
        this.myForm11.patchValue({pin1 : this.selectObj.pin1});
        // this.myForm11.patchValue({pin2 : this.selectObj.pin2});
        // this.myForm11.patchValue({pin3 : this.selectObj.pin3});
        // this.myForm11.patchValue({pin4 : this.selectObj.pin4});
        // this.myForm11.patchValue({pin5 : this.selectObj.pin5});
        this.myForm11.patchValue({imagen : this.selectObj.imagen});

        this.previsualizacion = this.selectObj.pin1;
        this.previsualizacion2 = this.selectObj.imagen;

        this.flag_vista = 2;
        this.flag_form = 11;

        this.scroll_to('id_scroll');
    }

    //accion 0=crear 1=editar
    crearForm11(accion : number = 0) {

        this.accion = accion;
        this.myForm11 = this.fb.group({

          nombre_comun  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          nombre_cientifico  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          descripcion  : ['', [ Validators.maxLength(1000) ]  ],
          pin1  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          pin2  : ['' /*, [ Validators.required, Validators.maxLength(250) ]*/  ],
          pin3  : ['' /*, [ Validators.required, Validators.maxLength(250) ]*/  ],
          pin4  : ['' /*, [ Validators.required, Validators.maxLength(250) ]*/  ],
          pin5  : ['' /*, [ Validators.required, Validators.maxLength(250) ]*/  ],
          imagen  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          
        }); 
      
    }

    cargarDataMyForm11(){

        this.myForm11.patchValue({nombre_comun : ''});
        this.myForm11.patchValue({nombre_cientifico : ''});
        this.myForm11.patchValue({descripcion : ''});
        this.myForm11.patchValue({pin1 : ''});
        this.myForm11.patchValue({pin2 : ''});
        this.myForm11.patchValue({pin3 : ''});
        this.myForm11.patchValue({pin4 : ''});
        this.myForm11.patchValue({pin5 : ''});
        this.myForm11.patchValue({imagen : ''});
        
        Object.values( this.myForm11.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get nombre_comunNoValido11() {
        return this.myForm11.get('nombre_comun').invalid && this.myForm11.get('nombre_comun').touched;
    }

    get nombre_cientificoNoValido11() {
        return this.myForm11.get('nombre_cientifico').invalid && this.myForm11.get('nombre_cientifico').touched;
    }

    get descripcionNoValido11() {
        return this.myForm11.get('descripcion').invalid && this.myForm11.get('descripcion').touched;
    }

    guardar11(): void {
        console.log( this.myForm11 );

        if (this.myForm11.invalid) {

            if(this.myForm11.value.pin1 == ''){
                Swal.fire({
                  title: 'Warning',
                  text: 'Suba el Pin en formato PNG',
                  icon: 'warning'
                });
            }if(this.myForm11.value.imagen == '' || this.myForm11.value.imagen == null){
                Swal.fire({
                  title: 'Warning',
                  text: 'Suba la imagen correspondiente a la especie',
                  icon: 'warning'
                });
            }else{
                Swal.fire({
                  title: 'Warning',
                  text: 'Completa los campos requeridos',
                  icon: 'warning'
                });    
            }
            

          return Object.values( this.myForm11.controls ).forEach( control => {
            
            if ( control instanceof FormGroup ) {
              Object.values( control.controls ).forEach( control => control.markAsTouched() );
            } else {
              control.markAsTouched();
            }
     
          });
         
        }else{

          if (this.accion == 0) {
            this.crear11();
          }else if (this.accion == 1) {
            this.editar11();
          }
          
        }
    }

    crear11(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  nombre_comun  : this.myForm11.value.nombre_comun,
                  nombre_cientifico  : this.myForm11.value.nombre_cientifico,
                  descripcion  : this.myForm11.value.descripcion,
                  pin1  : this.myForm11.value.pin1,
                  pin2  : this.myForm11.value.pin2,
                  pin3  : this.myForm11.value.pin3,
                  pin4  : this.myForm11.value.pin4,
                  pin5  : this.myForm11.value.pin5,
                  imagen  : this.myForm11.value.imagen
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('especies_arboles', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableData11.dataRows.push(
                      data.registro
                    );

                    that.atras();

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

    editar11(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  nombre_comun  : this.myForm11.value.nombre_comun,
                  nombre_cientifico  : this.myForm11.value.nombre_cientifico,
                  descripcion  : this.myForm11.value.descripcion,
                  pin1  : this.myForm11.value.pin1,
                  pin2  : this.myForm11.value.pin2,
                  pin3  : this.myForm11.value.pin3,
                  pin4  : this.myForm11.value.pin4,
                  pin5  : this.myForm11.value.pin5,
                  imagen  : this.myForm11.value.imagen
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`especies_arboles/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableData11.dataRows.length; ++i) {
                      if(that.tableData11.dataRows[i].id == that.selectObj.id){
                        that.tableData11.dataRows[i].nombre_comun = that.myForm11.value.nombre_comun;
                        that.tableData11.dataRows[i].nombre_cientifico = that.myForm11.value.nombre_cientifico;
                        that.tableData11.dataRows[i].descripcion = that.myForm11.value.descripcion;
                        that.tableData11.dataRows[i].pin1 = that.myForm11.value.pin1;
                        // that.tableData11.dataRows[i].pin2 = that.myForm11.value.pin2;
                        // that.tableData11.dataRows[i].pin3 = that.myForm11.value.pin3;
                        // that.tableData11.dataRows[i].pin4 = that.myForm11.value.pin4;
                        // that.tableData11.dataRows[i].pin5 = that.myForm11.value.pin5;
                        that.tableData11.dataRows[i].imagen = that.myForm11.value.imagen;
                      }
                    }

                    that.atras();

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

    aEliminar11(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.eliminar11();

    }

    eliminar11(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.nombre_cientifico }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`especies_arboles/${ this.selectObj.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableData11.dataRows.length; ++i) {
                      if(that.tableData11.dataRows[i].id == that.selectObj.id){
                        that.tableData11.dataRows.splice(i, 1);
                      }
                    }

                    that.atras();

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

    capturarFile(event): any {
        const archivoCapturado = event.target.files[0];

        if (archivoCapturado) {
          this.resizeImageWithFrame(archivoCapturado).then((resizedFile) => {
            // Aquí puedes trabajar con el 'resizedFile' como desees

            this.extraerBase64(resizedFile).then((imagen: any) => {
              // this.previsualizacion = imagen.base;
              // console.log(imagen);

                // Rojo: #fb0c06
                // Verde: #00b338
                // Amarillo: #f9d600
                // Negro: #000000
                // Verde add: #4F6D4F

                this.setCanvasPin(imagen.base,this.canvasPin1.nativeElement,'#fb0c06');
                this.setCanvasPin(imagen.base,this.canvasPin2.nativeElement,'#00b338');
                this.setCanvasPin(imagen.base,this.canvasPin3.nativeElement,'#f9d600');
                this.setCanvasPin(imagen.base,this.canvasPin4.nativeElement,'#000000');
                this.setCanvasPin(imagen.base,this.canvasPin5.nativeElement,'#4F6D4F');

            })
            //this.archivos.push(resizedFile)
            // 
            // console.log(event.target.files);

            setTimeout(()=>{
              this.subirArchivoPersonalizado();
            },200);

          });
        }

    }

    async resizeImageWithFrame(file: File): Promise<File> {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e: any) => {
            const img = new Image();
            img.src = e.target.result;
            img.onload = () => {

              const canvas = document.createElement('canvas');
              const ctx = canvas.getContext('2d');

                // Obtiene el ancho y alto de la imagen original
              var currentWidth = img.width;
              var currentHeight = img.height;

              // Comprobar si la imagen ya es cuadrada
              const isSquare = currentWidth === currentHeight;

              // Calcular el nuevo ancho y alto de la imagen
              let newWidth, newHeight;
              if (!isSquare) {
                if (currentWidth > currentHeight) {
                  newWidth = 512;
                  newHeight = Math.round(currentHeight * (newWidth / currentWidth));
                } else {
                  newHeight = 512;
                  newWidth = Math.round(currentWidth * (newHeight / currentHeight));
                }
              } else {
                newWidth = newHeight = Math.min(currentWidth, 512);
              }

              
              if (!isSquare) {

                // Asigna el nuevo ancho y alto al canvas
                canvas.width = 512;
                canvas.height = 512;

                // Dibujar la imagen en el canvas
                //var ctx = canvas.getContext("2d");

                const x = (512 - newWidth) / 2; // centra la imagen horizontalmente
                const y = (512 - newHeight) / 2; // centra la imagen verticalmente
                ctx.drawImage(img, x, y, newWidth, newHeight);
              } else {

                // Asigna el nuevo ancho y alto al canvas
                canvas.width = currentWidth;
                canvas.height = currentHeight;

                // Dibujar la imagen en el canvas
                //var ctx = canvas.getContext("2d");
                
                ctx.drawImage(img, 0, 0, currentWidth, currentHeight);
              }

              // Convierte el canvas a un blob (imagen) y resuelve la promesa
              canvas.toBlob((blob) => {
                const resizedFile = new File([blob], file.name, {
                  type: 'image/png',
                  lastModified: Date.now()
                });
                resolve(resizedFile);
              }, 'image/png');
            };
          };
          reader.readAsDataURL(file);
        });
    }


    extraerBase64 = async ($event: any) => new Promise((resolve, reject) => {
        try {
          const unsafeImg = window.URL.createObjectURL($event);
          const image = this.sanitizer.bypassSecurityTrustUrl(unsafeImg);
          const reader = new FileReader();
          reader.readAsDataURL($event);
          reader.onload = () => {
            resolve({
              base: reader.result
            });
          };
          reader.onerror = error => {
            resolve({
              base: null
            });
          };

        } catch (e) {
          return null;
        }
    })

   /**
   * Limpiar imagen
   */
    clearImage(): any {
        this.previsualizacion = '';
        this.myForm11.patchValue({pin1 : ''});
        this.myForm11.patchValue({pin2 : ''});
        this.myForm11.patchValue({pin3 : ''});
        this.myForm11.patchValue({pin4 : ''});
        this.myForm11.patchValue({pin5 : ''});
    }

    setCanvasPin(imgBase64, pin, hexadecimal){
        //const canvasEl: HTMLCanvasElement = this.canvasPin1.nativeElement;
        const canvasEl: HTMLCanvasElement = pin;
        const ctx = canvasEl.getContext('2d');

        const img_base = new Image();
        img_base.crossOrigin = 'Anonymous';

        img_base.src = imgBase64;
        img_base.onload = () => {

          canvasEl.width = img_base.width;
          canvasEl.height = img_base.height;

          ctx.drawImage(img_base, 0, 0);

          // Obtener los datos de píxeles de la imagen
          const imageData = ctx.getImageData(0, 0, canvasEl.width, canvasEl.height);
          const pixels = imageData.data;

          // Iterar a través de los píxeles para detectar el color X
          for (let i = 0; i < pixels.length; i += 4) {
            const red = pixels[i];
            const green = pixels[i + 1];
            const blue = pixels[i + 2];

            // Rojo  (255,0,0)  #FF0000
            // Verde  (0,255,0)  #00FF00
            // Azul  (0,0,255)  #0000FF

            // Comprobar si el píxel es Rojo
            //if ((red === 255 && green === 0 && blue === 0)) {
              
                // Convertir el color hexadecimal a componentes RGBA
                const { r, g, b } = this.hexToRGBA(hexadecimal);

                // Asignar los nuevos componentes de color a los píxeles
                pixels[i] = r; // componente rojo
                pixels[i + 1] = g; // componente verde
                pixels[i + 2] = b; // componente azul
            //}
          }

          // Establecer los datos de píxeles modificados en el canvas
          ctx.putImageData(imageData, 0, 0);

          // Convertir el canvas en una imagen y mostrarla en la página
          const img = canvasEl.toDataURL("image/png");
          //this.footerPersonalizado = img;

            // Rojo: #fb0c06
            // Verde: #00b338
            // Amarillo: #f9d600
            // Negro: #000000
            // Verde add: #4F6D4F

          if(hexadecimal == '#fb0c06'){
              this.imgBase64Pin1 = img;
              this.previsualizacion = img;
          }else if(hexadecimal == '#00b338'){
              this.imgBase64Pin2 = img;
          }else if(hexadecimal == '#f9d600'){
              this.imgBase64Pin3 = img;
          }else if(hexadecimal == '#000000'){
              this.imgBase64Pin4 = img;
          }else if(hexadecimal == '#4F6D4F'){
              this.imgBase64Pin5 = img;
          }

        };
    }

    // Función para convertir un color hexadecimal a componentes RGBA
    hexToRGBA(hex) {
        const bigint = parseInt(hex.slice(1), 16);
        const r = (bigint >> 16) & 255;
        const g = (bigint >> 8) & 255;
        const b = bigint & 255;
        return { r, g, b };
    }

    fixBinary (bin) {
        var length = bin.length;
        var buf = new ArrayBuffer(length);
        var arr = new Uint8Array(buf);
        for (var i = 0; i < length; i++) {
          arr[i] = bin.charCodeAt(i);
        }
        return buf;
    }

    subirArchivoPersonalizado(){

        Swal.fire({
          title: 'Espere',
          text: 'Subiendo imagen',
          icon: 'info',
          allowOutsideClick: false
        });
        Swal.showLoading();

        var png1 = this.imgBase64Pin1.split(',')[1];
        var binary1 = this.fixBinary(window.atob(png1));// <-- Usamos la fn "fixBinary"
        var the_file1 = new Blob([binary1], {type: 'image/png'});// <-- Sacamos el encode
        var imagen_firma1 = new File([the_file1], 'imagen_firma.png', { type: 'image/png' });

        var png2 = this.imgBase64Pin2.split(',')[1];
        var binary2 = this.fixBinary(window.atob(png2));// <-- Usamos la fn "fixBinary"
        var the_file2 = new Blob([binary2], {type: 'image/png'});// <-- Sacamos el encode
        var imagen_firma2 = new File([the_file2], 'imagen_firma.png', { type: 'image/png' });

        var png3 = this.imgBase64Pin3.split(',')[1];
        var binary3 = this.fixBinary(window.atob(png3));// <-- Usamos la fn "fixBinary"
        var the_file3 = new Blob([binary3], {type: 'image/png'});// <-- Sacamos el encode
        var imagen_firma3 = new File([the_file3], 'imagen_firma.png', { type: 'image/png' });

        var png4 = this.imgBase64Pin4.split(',')[1];
        var binary4 = this.fixBinary(window.atob(png4));// <-- Usamos la fn "fixBinary"
        var the_file4 = new Blob([binary4], {type: 'image/png'});// <-- Sacamos el encode
        var imagen_firma4 = new File([the_file4], 'imagen_firma.png', { type: 'image/png' });

        var png5 = this.imgBase64Pin5.split(',')[1];
        var binary5 = this.fixBinary(window.atob(png5));// <-- Usamos la fn "fixBinary"
        var the_file5 = new Blob([binary5], {type: 'image/png'});// <-- Sacamos el encode
        var imagen_firma5 = new File([the_file5], 'imagen_firma.png', { type: 'image/png' });

        //Crear el objeto FormData y agregar la imagen 
        const formData = new FormData();
        formData.append('pin1', imagen_firma1);
        formData.append('pin2', imagen_firma2);
        formData.append('pin3', imagen_firma3);
        formData.append('pin4', imagen_firma4);
        formData.append('pin5', imagen_firma5);

        var that = this;

        this.api_serv.postQueryUpload(`especies_arboles/link_pines`, formData)
        .subscribe({
          next(data : any) {
            console.log('Respuesta del servidor', data);
                that.myForm11.patchValue({pin1 : data.pin1});
                that.myForm11.patchValue({pin2 : data.pin2});
                that.myForm11.patchValue({pin3 : data.pin3});
                that.myForm11.patchValue({pin4 : data.pin4});
                that.myForm11.patchValue({pin5 : data.pin5});
       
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

    //subida de imagen de especie
    capturarFile2(event): any {
        const archivoCapturado = event.target.files[0]
        this.extraerBase64(archivoCapturado).then((imagen: any) => {
          this.previsualizacion2 = imagen.base;
          console.log(imagen);

        })
        this.archivos2.push(archivoCapturado)
        // 
        // console.log(event.target.files);

        setTimeout(()=>{
          this.subirArchivo2();
        },200);

    }

    clearImage2(): any {
        this.previsualizacion2 = '';
        this.archivos2 = [];
        this.myForm11.patchValue({iamgen : ''});
        this.imagen2 = null;
    }

    subirArchivo2(){
        try {

          const formularioDeDatos = new FormData();
          /* this.archivos.forEach(archivo => {
            formularioDeDatos.append('files', archivo)
          }) */

          if (this.archivos2.length > 0) {
             

            Swal.fire({
              title: 'Espere',
              text: 'Subiendo imagen',
              icon: 'info',
              allowOutsideClick: false
            });
            Swal.showLoading();       

            formularioDeDatos.append('archivo', this.archivos2[0]);

            var that = this;
          
              this.api_serv.postQueryUpload('especies_arboles/link_imagen', formularioDeDatos)
              .subscribe({
                next(data : any) {
                  //console.log(data);
                  console.log('Respuesta del servidor', data);
                  that.myForm11.patchValue({imagen : data.imagen});
           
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

          }else{

            Swal.fire({
              title: 'Warning',
              text: 'Seleccione una imagen',
              icon: 'warning'
            }); 

          }

        } catch (e) {
          console.log('ERROR', e);

          Swal.fire({
              title: 'Warning',
              text: 'Error al intentar cargar la imagen',
              icon: 'warning'
            }); 
        }
        

    }
}
