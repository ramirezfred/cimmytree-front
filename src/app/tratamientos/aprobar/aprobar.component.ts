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
    selector: 'aprobar-cmp',
    templateUrl: 'aprobar.component.html',
    styleUrls: ['./aprobar.component.css'],
})



export class AprobarComponent implements OnInit, OnDestroy {
    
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

    tratamientos = [];

    public previsualizacion: string;
    public archivos: any = [];
    imagen : any = null;

    @ViewChild('fileInputImagen') fileInputImagen : ElementRef;

    public tableData4: DataTable;

    individuo_num : any = null;

    public dataTable: DataTable;

    url_img : string = '';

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

    this.getLista();

    var that = this;

    //this.crearForm();

      // you can also use the nav-pills-[blue | azure | green | orange | red] for a different color of wizard
      // Code for the Validator
          var $validator = $('.card-wizard form').validate({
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
        });
      $('#wizardCard2').bootstrapWizard({
          tabClass: 'nav nav-pills',
          nextSelector: '.btn-next',
          previousSelector: '.btn-back',
          lastSelector: '.btn-finish',
          onNext: function(tab, navigation, index) {

              var $valid = $('.card-wizard form').valid();
              if(!$valid) {
                  $validator.focusInvalid();
                  return false;
              }

              if(index == 1){
                if(that.individuo.id == '' || that.individuo.id == null){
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

      this.getTratamientos();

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

  ngAfterViewInit(){
      // Init Tooltips
      $('[rel="tooltip"]').tooltip();

  }

  firstPestana() {
    // Mostrar la pestaña seleccionada
    //$('#wizardCard2').bootstrapWizard('show', indicePestana);
    $('#wizardCard2').bootstrapWizard('first');

    // Ocultar el botón "Atrás"
    $('#wizardCard2').find('.btn-back').hide();

    // Mostrar el botón "Siguiente"
    $('#wizardCard2').find('.btn-next').show();

    // Ocultar el botón "Finalizar"
    $('#wizardCard2').find('.btn-finish').hide();
  }

  initTable(){
  //ngAfterViewInit(){

      $('#datatable-aprobar-tratamientos').DataTable({
          "pagingType": "full_numbers",
          "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
          responsive: false,
          language: {
          search: "_INPUT_",
          searchPlaceholder: "Buscar",
          url: "//cdn.datatables.net/plug-ins/1.12.1/i18n/es-ES.json",
          }

      });


      // var table = $('#datatable-individuos').DataTable();

      // // Edit record
      // table.on( 'click', '.edit', function () {
      //     var $tr = $(this).closest('tr');

      //     var data = table.row($tr).data();
      //     //alert( 'You press on Row: ' + data[0] + ' ' + data[1] + ' ' + data[2] + '\'s row.' );
      //     console.log (data);
      // } );

      // // Delete a record
      // table.on( 'click', '.remove', function (e) {
      //     var $tr = $(this).closest('tr');
      //     table.row($tr).remove().draw();
      //     e.preventDefault();
      // } );

      // //Like record
      // table.on( 'click', '.like', function () {
      //     alert('You clicked on Like button');
      // });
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

    this.scroll_to('id_scroll');
  }

  getLista(){

    this.flag_table = false;

    this.listado = [];
    this.listadoCopy = [];

    Swal.fire({
      title: 'Espere',
      text: 'Cargando',
      icon: 'info',
      allowOutsideClick: false
    });
    Swal.showLoading();
  
    var datos = {};

    var that = this;

    this.api_serv.getQuery(`tratamientos/por_aprobar/${this.secion_serv.getUserId()}`)
    .subscribe({
      next(data : any) {
        console.log(data);

        that.listado = data.coleccion;
        Swal.close ();

        if(that.listado.length == 0){
          Swal.fire({
            title: 'Info',
            text: 'Actualmente no tienes tratamientos por aprobar.',
            icon: 'info',
          });
        }

        that.dataTable = {
          headerRow: [ '#', 'Individuo', 'Especie', 'Tto.', 'Emisor', 'Actions' ],
          dataRows: that.listado
        };

        setTimeout(()=>{

          that.flag_table = true;

          setTimeout(()=>{

            that.initTable();

            // Init Tooltips
            $('[rel="tooltip"]').tooltip();

          },200);

        },300);

      },
      error(msg) {
        console.log(msg);

        that.tratarError(msg);

      }
    });

  }

  aEditar(item, index: number): void {
      this.crearForm();

      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      //this.flag_vista = 2;
      this.getTratamiento();
  }

  crearForm() {

    this.myForm = this.fb.group({

      //user_emisor_id  : ['', [ Validators.required ]  ],

      individuo_id  : ['', [ Validators.required ]  ],
      individuo_num  : ['', [ Validators.required ]  ],

      cat_tratamiento_id  : ['', [ Validators.required ]  ],
      motivo  : ['', [ Validators.required, Validators.maxLength(3000) ]  ],       
      objetivo  : ['', [ Validators.required, Validators.maxLength(3000) ]  ],
      observaciones  : ['', [ Validators.maxLength(3000) ]  ], 

      duracion  : ['', [ Validators.required, Validators.min(1) ]  ],


    }); 

  }

  cargarDataMyForm(){

        this.myForm.patchValue({individuo_id : ''});
        this.myForm.patchValue({individuo_num : ''});
        this.myForm.patchValue({cat_tratamiento_id : ''});
        this.myForm.patchValue({motivo : ''});
        this.myForm.patchValue({objetivo : ''});
        this.myForm.patchValue({observaciones : ''});
        this.myForm.patchValue({duracion : ''});

        this.tableData3.dataRows = [];
        this.individuo = {
          id : null,
          numero : null,
          lat : null,
          lng : null
        };

        this.tableData4.dataRows = [];
        
        Object.values( this.myForm.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

  }

  getTratamientos(){

    this.tratamientos = [];
  
    var datos = {};

    var that = this;

    this.api_serv.getQuery(`cat_tratamientos`)
    .subscribe({
      next(data : any) {
        console.log(data);

        that.tratamientos = data.coleccion;

        if(that.tratamientos.length == 0){
          Swal.fire({
            title: 'Info',
            text: 'Actualmente no hay tipos de tratamientos registrados.',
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

  onKeyUp(event: KeyboardEvent) {
    if (event.keyCode === 13) {
      // Tu código para el evento
      if(this.myForm.value.individuo_num != '' && this.myForm.value.individuo_num != null){
        this.getIndividuo(this.myForm.value.individuo_num);
      }
    }
  }

  buscarIndividuo() {
    if(this.myForm.value.individuo_num != '' && this.myForm.value.individuo_num != null){
      this.getIndividuo(this.myForm.value.individuo_num);
    }
  }

  getIndividuo(termino_busqueda, flag_alert = true){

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

  detallesIndividuo(){
    this.router.navigateByUrl('/pages-simples/individual-profile/'+this.individuo.id);
  }

  cargarImagen(){
    this.fileInputImagen.nativeElement.click();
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
      
        this.api_serv.postQueryUpload('tratamientos/link_justificaciones', formularioDeDatos)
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

      if (this.myForm.invalid || this.tableData4.dataRows.length == 0) {

        if(this.tableData4.dataRows.length == 0){
          Swal.fire({
            title: 'Warning',
            text: 'Debe adjuntar de una a cinco imágenes que justifiquen los motivos del tratamiento.',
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

        //this.editar();
        this.aprobar();
        
      }
  }

  editar(){

      Swal.fire({
        title: '¿Está seguro?',
        text: `Está seguro que desea editar el tratamiento`,
        icon: 'question',
        showConfirmButton: true,
        showCancelButton: true
      }).then( resp => {

          if ( resp.value ) {
 
              var datos= {

                motivo  : this.myForm.value.motivo,
                cat_tratamiento_id  : this.myForm.value.cat_tratamiento_id,
                objetivo  : this.myForm.value.objetivo,
                observaciones  : this.myForm.value.observaciones,
                duracion  : this.myForm.value.duracion,
                justificaciones  : JSON.stringify(this.tableData4.dataRows)

              };

              Swal.fire({
                title: 'Espere',
                text: 'Ejecutando...',
                icon: 'info',
                allowOutsideClick: false
              });
              Swal.showLoading();

              var that = this;

              this.api_serv.putQuery(`tratamientos/${ this.selectObj.id }`, datos)
              .subscribe({
                next(data : any) {
                  console.log(data);

                  Swal.fire({
                    title: 'Info',
                    text: data.message,
                    icon: 'info',
                  });

                  for (var i = 0; i < that.dataTable.dataRows.length; ++i) {
                    if(that.dataTable.dataRows[i].id == that.selectObj.id){
                      that.dataTable.dataRows[i].tipo_trat = data.registro.tipo_trat;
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

  aEliminar(item, index: number): void {
    //this.selectObj = Object.assign({},obj);
    this.selectObj = JSON.parse(JSON.stringify(item));
    this.selectObjIndex = index;

    this.eliminar();

  }

  eliminar(){

      Swal.fire({
        title: '¿Está seguro?',
        text: `Está seguro que desea eliminar el tratamiento`,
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

              this.api_serv.deleteQuery(`tratamientos/${ this.selectObj.id }`)
              .subscribe({
                next(data : any) {
                  console.log(data);

                  Swal.fire({
                    title: 'Info',
                    text: data.message,
                    icon: 'info',
                  });

                  //that.listado.splice(that.selectObjIndex, 1);
                  for (var i = 0; i < that.dataTable.dataRows.length; ++i) {
                    if(that.dataTable.dataRows[i].id == that.selectObj.id){
                      that.dataTable.dataRows.splice(i, 1);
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

  getTratamiento(){

      this.tableData3.dataRows = [];
      this.individuo = {
        id : null,
        numero : null,
        lat : null,
        lng : null
      };

      this.tableData4.dataRows = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`tratamientos/${this.selectObj.id}`)
      .subscribe({
        next(data : any) {
          console.log(data);

            let obj = data.registro;

            that.myForm.patchValue({individuo_id : obj.individuo_id});
            that.myForm.patchValue({individuo_num : obj.individuo.numero});
            that.myForm.patchValue({cat_tratamiento_id : obj.cat_tratamiento_id});
            that.myForm.patchValue({motivo : obj.motivo});
            that.myForm.patchValue({objetivo : obj.objetivo});
            that.myForm.patchValue({observaciones : obj.observaciones});
            that.myForm.patchValue({duracion : obj.duracion});

            that.tableData3.dataRows.push(obj.individuo);
            that.individuo = {
              id : obj.individuo.id,
              numero : obj.individuo.numero,
              lat : null,
              lng : null
            };

            that.tableData4.dataRows = obj.justificaciones;

            that.flag_vista = 2;
            that.scroll_to('id_scroll');

            Swal.close ();

            setTimeout(()=>{

              that.firstPestana();

            },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

  }

  aprobar(){

    if(this.tableData4.dataRows.length == 0){
      Swal.fire({
        title: 'Warning',
        text: 'Debe adjuntar de una a cinco imágenes que justifiquen los motivos del tratamiento.',
        icon: 'warning'
      });
    }else{
          
      Swal.fire({
        title: '¿Está seguro?',
        text: `Está seguro que desea aprobar el tratamiento`,
        icon: 'question',
        showConfirmButton: true,
        showCancelButton: true
      }).then( resp => {

          if ( resp.value ) {
 
              var datos= {

                user_id  : this.secion_serv.getUserId(),
                motivo  : this.myForm.value.motivo,
                cat_tratamiento_id  : this.myForm.value.cat_tratamiento_id,
                objetivo  : this.myForm.value.objetivo,
                observaciones  : this.myForm.value.observaciones,
                duracion  : this.myForm.value.duracion,
                justificaciones  : JSON.stringify(this.tableData4.dataRows)

              };

              Swal.fire({
                title: 'Espere',
                text: 'Ejecutando...',
                icon: 'info',
                allowOutsideClick: false
              });
              Swal.showLoading();

              var that = this;

              this.api_serv.postQuery(`tratamientos/aprobar/${ this.selectObj.id }`, datos)
              .subscribe({
                next(data : any) {
                  console.log(data);

                  Swal.fire({
                    title: 'Info',
                    text: data.message,
                    icon: 'info',
                  });

                  //that.listado.splice(that.selectObjIndex, 1);
                  for (var i = 0; i < that.dataTable.dataRows.length; ++i) {
                    if(that.dataTable.dataRows[i].id == that.selectObj.id){
                      that.dataTable.dataRows.splice(i, 1);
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
              
  }









}
