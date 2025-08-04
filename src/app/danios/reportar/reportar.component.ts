import { Component, OnInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';

//Mis imports
import { APIService } from '../../services/API/API.service';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { FormGroupDirective, NgForm } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router, ActivatedRoute } from '@angular/router';
import { SesionService } from '../../services/sesion/sesion.service';

//import { TableData } from '../../lbd/lbd-table/lbd-table.component';

import { DomSanitizer } from '@angular/platform-browser';

import { Location } from '@angular/common';

declare var $:any;

declare interface DataTable {
    headerRow: string[];
    //footerRow: string[];
    dataRows: any[];
}


@Component({
    selector: 'reportar-cmp',
    templateUrl: 'reportar.component.html',
    styleUrls: ['./reportar.component.css'],
})



export class ReportarComponent implements OnInit, OnDestroy {
    
    flag_vista = 1;
    myForm: FormGroup;
    accion : any = null; //0=crear 1=editar

    public listado: any = [];
    public listadoCopy: any = [];

    selectObj : any = null;
    selectObjIndex : number = null;

    flag_table = false;

    type : FormGroup;

    public tableData3: DataTable;

    public individuo = {
      id : null,
      numero : null,
      lat : null,
      lng : null
    };

    danios = [];
    danio_items = [];

    public previsualizacion: string;
    public archivos: any = [];
    imagen : any = null;

    @ViewChild('fileInputImagen') fileInputImagen : ElementRef;

    public tableData4: DataTable;

    individuo_num : any = null;

    url_img : string = '';

    niveles = [
      {
          id: 1,
          nivel: 'Bajo',
          color: '#f9d600'
      },
      {
          id: 2,
          nivel: 'Medio',
          color: '#fb0c06'
      },
      {
          id: 3,
          nivel: 'Alto',
          color: '#000000'
      }
    ];

    catalogoIndividuos = [];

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
      // this.activatedRoute.params.subscribe( params => {
      //   console.log( params['individuo_num'] );

      //   this.individuo_num = params['individuo_num'];

      // });
      if(localStorage.getItem('individuo_id')){
        this.individuo_num = localStorage.getItem('individuo_id');
      }
      localStorage.removeItem('individuo_id')

    }

  isFieldValid(form: FormGroup, field: string) {
    return !form.get(field).valid && form.get(field).touched;
  }

  displayFieldCss(form: FormGroup, field: string) {
    return {
      'has-error': this.isFieldValid(form, field),
      'has-success': this.isFieldValid(form, field)
    };
  }
  onFinishWizard(){
      //here you can do something, sent the form to server via ajax and show a success message with swal
      //Swal.fire("Good job!", "You clicked the finish button!", "success");
      //this.guardar();
  }

  ngOnInit(){

    var that = this;

    //this.crearForm();

      // you can also use the nav-pills-[blue | azure | green | orange | red] for a different color of wizard
      // Code for the Validator
          /*var $validator = $('.card-wizard form').validate({
            rules: {
              _individuo_num: {
                required: true
              },
              _motivo: {
                required: true,
                maxlength: 3000,
              },
              _objetivo: {
                required: true,
                maxlength: 3000,
              },
              _observaciones: {
                required: false,
                maxlength: 3000,
              },
              _cat_tratamiento_id: {
                required: true,
              },
              _duracion: {
                required: true,
                min: 1,
              }
            },

         highlight: function(element) {
                  $(element).parent().addClass('has-error').removeClass('has-success');
               },
               success: function(element) {
                  $(element).parent().addClass('has-success').removeClass('has-error');
               }
        });*/
      $('#wizardCardDanio').bootstrapWizard({
          tabClass: 'nav nav-pills',
          nextSelector: '.btn-next',
          previousSelector: '.btn-back',
          lastSelector: '.btn-finish',
          onNext: function(tab, navigation, index) {

              var $valid = $('.card-wizard form').valid();
              if(!$valid) {
                  //$validator.focusInvalid();
                  return false;
              }

              if(index == 1){
                if(that.individuo.id == '' || that.individuo.id == null){
                  return false;
                }
              }

              if(index == 2){
                if(that.myForm.value.cat_danio_id == '' || that.myForm.value.cat_danio_id == null){
                  return false;
                }
                if(that.myForm.value.cat_danio_tipo_id == '' || that.myForm.value.cat_danio_tipo_id == null){
                  return false;
                }
              }

              if(index == 3){
                if(that.myForm.value.motivo == '' || that.myForm.value.motivo == null){
                  return false;
                }

                // if(that.myForm.value.objetivo == '' || that.myForm.value.objetivo == null){
                //   return false;
                // }
              }

              if(index == 4){
                if(that.tableData4.dataRows.length < 3){

                  Swal.fire({
                    title: 'Warning',
                    text: 'Debe adjuntar de tres a cinco imágenes que justifiquen los motivos del reporte.',
                    icon: 'warning'
                  });

                  return false;
                }
              }

              if(index == 5){
                if(that.myForm.value.nivel == '' || that.myForm.value.nivel == null){
                  return false;
                }
              }


          },
          onInit : function(tab, navigation, index){

              //check number of tabs and fill the entire row
              var $total = navigation.find('li').length;
              var $width = 100/$total;

              var $display_width = $(document).width();

              if($display_width < 600 && $total > 3){
                 $width = 50;
              }

              navigation.find('li').css('width',$width + '%');
          },
          onTabClick : function(tab, navigation, index){
              // Disable the posibility to click on tabs
              return false;
          },
          onTabShow: function(tab, navigation, index) {
              var $total = navigation.find('li').length;
              var $current = index+1;

              var wizard = navigation.closest('.card-wizard');

              // If it's the last tab then hide the last button and show the finish instead
              if($current >= $total) {
                  $(wizard).find('.btn-next').hide();
                  $(wizard).find('.btn-finish').show();
              } else if($current == 1){
                  $(wizard).find('.btn-back').hide();
              } else {
                  $(wizard).find('.btn-back').show();
                  $(wizard).find('.btn-next').show();
                  $(wizard).find('.btn-finish').hide();
              }
          },
          onLast: function(tab,navigation,index){

              //here you can do something, sent the form to server via ajax and show a success message with swal
              //Swal.fire("Good job!", "You clicked the finish button!", "success");
              that.guardar();
          }

      });

      this.tableData3 = {
          headerRow: [ 'Especie', 'DN (cm)',  'AL (m)' ],
          dataRows: [
              
          ]
      };

      this.getDanios();

      this.tableData4 = {
            headerRow: [ '', ''],
            dataRows: [
            ]
        };

      if(this.individuo_num){
        this.myForm.patchValue({individuo_num : this.individuo_num});
        this.buscarIndividuo();
      }
  }

  ngOnDestroy() {
    // acciones de destrucción
    this.closeModal('#myModalImg');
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

  openModal(modal_id){
    $(modal_id).modal('show');
  }

  closeModal(modal_id){
    $(modal_id).modal('hide');
  }

  atras(): void {
    this.selectObj = null;
    this.selectObjIndex = null;
    this.flag_vista = 1;
  }

  crearForm() {

    this.myForm = this.fb.group({

      //user_emisor_id  : ['', [ Validators.required ]  ],

      individuo_id  : ['', [ Validators.required ]  ],
      individuo_num  : ['', [ Validators.required ]  ],

      cat_danio_id  : ['', [ Validators.required ]  ],
      cat_danio_tipo_id  : ['', [ Validators.required ]  ],
      motivo  : ['', [ Validators.required, Validators.maxLength(3000) ]  ],       
      //objetivo  : ['', [ Validators.required, Validators.maxLength(3000) ]  ],
      observaciones  : ['', [ Validators.maxLength(3000) ]  ], 
      nivel  : ['', [ Validators.required ]  ],


    }); 

  }

  cargarDataMyForm(){

        this.myForm.patchValue({individuo_id : ''});
        this.myForm.patchValue({individuo_num : ''});
        this.myForm.patchValue({cat_danio_id : ''});
        this.myForm.patchValue({cat_danio_tipo_id : ''});
        this.myForm.patchValue({motivo : ''});
        //this.myForm.patchValue({objetivo : ''});
        this.myForm.patchValue({observaciones : ''});
        this.myForm.patchValue({nivel : ''});

        this.tableData3.dataRows = [];
        this.individuo = {
          id : null,
          numero : null,
          lat : null,
          lng : null
        };

        this.tableData4.dataRows = [];

        this.danio_items = [];
        
        Object.values( this.myForm.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

  }

  getDanios(){

    this.danios = [];
  
    var datos = {};

    var that = this;

    this.api_serv.getQuery(`cat_danios`)
    .subscribe({
      next(data : any) {
        console.log(data);

        that.danios = data.coleccion;

        if(that.danios.length == 0){
          Swal.fire({
            title: 'Info',
            text: 'Actualmente no hay tipos de daños registrados.',
            icon: 'info',
          });
        }

      },
      error(msg) {
        console.log(msg);

        that.tratarError(msg);

      }
    });

  }

  getDanioItems(cat_dano_id){

    this.danio_items = [];
    this.myForm.patchValue({cat_danio_tipo_id : ''});

    Swal.fire({
      title: 'Espere',
      text: 'Buscando...',
      icon: 'info',
      allowOutsideClick: false
    });
    Swal.showLoading(); 
  
    var datos = {};

    var that = this;

    this.api_serv.getQuery(`cat_danios/${cat_dano_id}`)
    .subscribe({
      next(data : any) {
        console.log(data);

        that.danio_items = data.registro.tipos;

        if(that.danio_items.length == 0){
          Swal.fire({
            title: 'Info',
            text: 'Actualmente no hay items registrados para este tipo de daño.',
            icon: 'info',
          });
        }else{
          Swal.close ();
        }

      },
      error(msg) {
        console.log(msg);

        that.tratarError(msg);

      }
    });

  }

  onKeyUp(event: KeyboardEvent) {
    if (event.keyCode === 13) {
      // Tu código para el evento
      if(this.myForm.value.individuo_num != '' && this.myForm.value.individuo_num != null){
        this.catalogoIndividuos = [];
        this.getIndividuo(this.myForm.value.individuo_num);
      }
    }else{

        if(this.myForm.value.individuo_num != '' && this.myForm.value.individuo_num != null){

          //solo numeros
          if(/^\d+$/.test(this.myForm.value.individuo_num)){
            this.filtrarIndividuos();
          }
          //a partir de 3 letras
          else if(this.myForm.value.individuo_num.length >= 3){
            this.filtrarIndividuos();
          }

        }else{
          this.catalogoIndividuos = [];
        }
        
      }
  }

  buscarIndividuo() {
    if(this.myForm.value.individuo_num != '' && this.myForm.value.individuo_num != null){
      this.catalogoIndividuos = [];
      this.getIndividuo(this.myForm.value.individuo_num);
    }
  }

  getIndividuo(termino_busqueda, flag_alert = true){

    this.catalogoIndividuos = [];
    this.tableData3.dataRows = [];
    this.individuo = {
      id : null,
      numero : null,
      lat : null,
      lng : null
    };
    this.myForm.patchValue({individuo_id : ''});

    if(flag_alert){
      Swal.fire({
        title: 'Espere',
        text: 'Buscando...',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();  
    }
  
    var datos = {};

    var that = this;

    this.api_serv.getQuery(`individuos/filter_numero/${termino_busqueda}`)
    .subscribe({
      next(data : any) {
        console.log(data);

          let obj = data.registro;
          Swal.close ();

          //that.router.navigateByUrl('/pages/individual-profile/'+obj.id);
          that.tableData3.dataRows.push(obj);
          that.individuo.id = obj.id;
          that.individuo.numero = obj.numero;
          that.individuo.lat = obj.lat;
          that.individuo.lng = obj.lng;

          that.myForm.patchValue({individuo_id : obj.id});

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

  filtrarIndividuos(){

      this.catalogoIndividuos = [];
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`mapa/cat_individuos?termino=${this.myForm.value.individuo_num}`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.catalogoIndividuos = data.coleccion;

        },
        error(msg) {
          console.log(msg);
          //that.tratarError(msg);
        }
      });

  }

  changeSetIndiviuo(individuo_id){
    this.catalogoIndividuos = [];
    this.tableData3.dataRows = [];
    this.individuo = {
      id : null,
      numero : null,
      lat : null,
      lng : null
    };
    //this.termino_busqueda = '';
    this.myForm.patchValue({individuo_num : individuo_id});
    this.getIndividuo(individuo_id);
  }

  detallesIndividuo(){
    this.router.navigateByUrl('/pages-simples/individual-profile/'+this.individuo.id);
  }

  //flag_file_imagen = true;
  cargarImagen(){

    // this.flag_file_imagen = false;
    // setTimeout(()=>{
    //   this.flag_file_imagen = true;
    //   setTimeout(()=>{
    //     this.fileInputImagen.nativeElement.value = '';
    //     setTimeout(()=>{
    //         this.fileInputImagen.nativeElement.click();
    //     },50);
    //   },50);
    // },150);

    this.fileInputImagen.nativeElement.value = '';
    setTimeout(()=>{
        this.fileInputImagen.nativeElement.click();
    },50);
  }

  capturarFile(event): any {

    if(this.tableData4.dataRows.length == 5){
      Swal.fire({
        title: 'Info',
        text: 'Límite de imágenes alcanzado.',
        icon: 'info'
      });  
    }else{
      this.archivos = [];
      const archivoCapturado = event.target.files[0]
      this.extraerBase64(archivoCapturado).then((imagen: any) => {
        this.previsualizacion = imagen.base;
        //console.log(imagen);

      })
      this.archivos.push(archivoCapturado)
      // 
      // console.log(event.target.files);

      setTimeout(()=>{
        this.subirArchivo();
      },200);
    }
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
   * Subir archivo
   */
  subirArchivo(): any {
    try {
      const formularioDeDatos = new FormData();
      /* this.archivos.forEach(archivo => {
        formularioDeDatos.append('files', archivo)
      }) */

      if (this.archivos.length > 0) {
        formularioDeDatos.append('archivo', this.archivos[0]); 

        Swal.fire({
          title: 'Espere',
          text: 'Subiendo archivo...',
          icon: 'info',
          allowOutsideClick: false
        });
        Swal.showLoading();

        var that = this;
      
        this.api_serv.postQueryUpload('danios/link_justificaciones', formularioDeDatos)
        .subscribe({
          next(data : any) {
            console.log(data);

            that.tableData4.dataRows.push({
              url : data.archivo
            });

            Swal.fire({
              title: 'Info',
              text: data.message,
              icon: 'info',
            });

            that.fileInputImagen.nativeElement.value = '';
            
          },
          error(msg) {
            console.log(msg);

            that.tratarError(msg);
    
          }
        });

      }else{
        //alert('Seleccione una imagen');

        Swal.fire({
          title: 'Warning',
          text: 'Seleccione una imagen',
          icon: 'warning'
        });

      }

      

    } catch (e) {
      console.log('ERROR', e);
    }
  }

  aEliminarImg(item, index: number): void {

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar la imagen`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                this.tableData4.dataRows.splice(index, 1);

            }

        });
                
  }

  verImg (item, index: number){

    let url = item.url;

    // Agrega un parámetro de marca de tiempo para evitar la caché
    const timestamp = new Date().getTime();
    url += `?timestamp=${timestamp}`;


    // var objeto_window_referencia;
    // var configuracion_ventana = "menubar=yes,location=yes,resizable=yes,scrollbars=yes,status=yes";
    // objeto_window_referencia = window.open(url, "Imagen", configuracion_ventana);

    this.url_img = url;
    this.openModal('#myModalImg');

  }

  guardar(): void {
      console.log( this.myForm );

      if (this.myForm.invalid || this.tableData4.dataRows.length < 3) {

        if(this.tableData4.dataRows.length < 3){
          Swal.fire({
            title: 'Warning',
            text: 'Debe adjuntar de tres a cinco imágenes que justifiquen los motivos del reporte.',
            icon: 'warning'
          });
        }else{
          Swal.fire({
            title: 'Warning',
            text: 'Completa los campos requeridos.',
            icon: 'warning'
          });  
        }
        

        return Object.values( this.myForm.controls ).forEach( control => {
          
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsTouched() );
          } else {
            control.markAsTouched();
          }
   
        });
       
      }else{

        this.crear();
        
      }
  }

  crear(){

      let individuo_id  = this.myForm.value.individuo_id;

      Swal.fire({
        title: '¿Está seguro?',
        text: `Está seguro que desea generar el reporte`,
        icon: 'question',
        showConfirmButton: true,
        showCancelButton: true
      }).then( resp => {

          if ( resp.value ) {
 
              var datos= {

                user_emisor_id  : this.secion_serv.getUserId(),
                motivo  : this.myForm.value.motivo,
                individuo_id  : this.myForm.value.individuo_id,
                individuo_num  : this.myForm.value.individuo_num,
                cat_danio_tipo_id  : this.myForm.value.cat_danio_tipo_id,
                //objetivo  : this.myForm.value.objetivo,
                observaciones  : this.myForm.value.observaciones,
                justificaciones  : JSON.stringify(this.tableData4.dataRows),
                nivel  : this.myForm.value.nivel,
              };

              Swal.fire({
                title: 'Espere',
                text: 'Ejecutando...',
                icon: 'info',
                allowOutsideClick: false
              });
              Swal.showLoading();

              var that = this;

              this.api_serv.postQuery('danios', datos)
              .subscribe({
                next(data : any) {
                  console.log(data);

                  // Swal.fire({
                  //   title: 'Info',
                  //   text: data.message,
                  //   icon: 'info',
                  // });

                  that.cargarDataMyForm();

                  Swal.fire({
                    title: '¿Sugerir Tratamiento?',
                    text: 'Desea sugerir un tratamiento para el reporte',
                    icon: 'question',
                    showCancelButton: true,
                    cancelButtonText: 'No',
                    confirmButtonText: 'Si',
                    allowOutsideClick: false,
                  }).then((result) => {
                    if (result.isConfirmed) {

                      localStorage.setItem('individuo_id', individuo_id);
                      localStorage.setItem('danio_id', data.registro.id);
                      setTimeout(()=>{

                          that.router.navigateByUrl('/tratamientos/sugerir-tratamiento');

                      },20);

                    } /*else if (result.dismiss === Swal.DismissReason.cancel) {
                      // Acción a ejecutar cuando se hace clic en Cancelar
                      console.log('Cancelar');
                    }*/else{
                      that.router.navigateByUrl('/dashboard');
                    }
                  });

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

  changeDanio(event){
    //console.log('event '+event);
    this.getDanioItems(event);
  }









}
