import { Component, OnInit, AfterViewInit } from '@angular/core';

//Mis imports
import { APIService } from '../services/API/API.service';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import Swal from 'sweetalert2';

import proj4 from 'proj4';

import { Location } from '@angular/common';

declare var $: any;

declare interface TableData {
    headerRow: string[];
    dataRows: any[];
}

declare interface DataTable {
    headerRow: string[];
    footerRow: string[];
    dataRows: any[];
}

@Component({
    selector: 'individuos-cmp',
    templateUrl: 'individuos.component.html',
    styleUrls: ['./individuos.component.css'],
})

export class IndividuosComponent implements OnInit {

    flag_vista = 1;
    myForm: FormGroup;
    accion : any = null; //0=crear 1=editar

    public dataTable: DataTable;

    public listado: any = [];
    public listadoCopy: any = [];

    selectObj : any = null;
    selectObjIndex : number = null;

    flag_table = false;

    public c_fitosanitarias: any = [];
    public c_follaje: any = [];
    public danos_fisicos: any = [];
    public otros: any = [];

    //catalogos
    public cat_tipos_areas_verdes: any = [];
    public cat_formas_sitios: any = [];
    public cat_condiciones_sitios: any = [];
    public cat_especies: any = [];
    public cat_niveles_afectacion: any = [];
    public cat_dominancias: any = [];
    public cat_edades: any = [];
    public cat_c_fitosanitarias: any = [];
    public cat_c_follaje: any = [];
    public cat_danos_fisicos: any = [];
    public cat_otros: any = [];

    regularItems = ['Pizza', 'Pasta', 'Parmesan'];
    filledItems = ['Pizza', 'Pasta', 'Parmesan'];

    constructor(
        private api_serv: APIService,
        private http: HttpClient,
        private fb: FormBuilder,
        private _location: Location,
    )
    {
        localStorage.setItem('ruta_login', '0');

        this.crearForm(0);
        //this.crearListenersForm();

    }

    ngOnInit() {

        this.getLista();

        $('[data-toggle="collapse-hover"]').each(function () {
            var thisdiv = $(this).attr("data-target");
            $(thisdiv).addClass("collapsed");
            $(thisdiv).ariaExpanded = false;
            $(this).addClass("collapsed")
            $(this).ariaExpanded = false;
            $(thisdiv).css({
                'transition': 'all 0.3s linear 0s'
            });
        });

        $('[data-toggle="collapse-hover"]').hover(function () {
            var thisdiv = $(this).attr("data-target");
            if (!$(this).hasClass('state-open') && $(this).hasClass('collapsed')) {
                $(this).ariaExpanded = true
                $(thisdiv).addClass('in');
                $(thisdiv).ariaExpanded = true;
                $(this).removeClass('collapsed');
                $(thisdiv).css({
                    'height': '30px',
                    'overflow': 'hidden',
                    'transition': 'all 0.3s linear 0s'
                });
            }

        },
            function () {
                var thisdiv = $(this).attr("data-target");
                if (!$(this).hasClass('state-open') && !$(this).hasClass('collapsed')) {
                    $(thisdiv).removeClass('in');
                    $(thisdiv).ariaExpanded = false;

                    $(this).addClass('collapsed');
                    $(this).ariaExpanded = false;
                    $(thisdiv).css({
                        'height': '0px',
                        'transition': 'all 0.3s linear 0s'
                    });
                }
            }).click(function (event) {
                event.preventDefault();
                var thisdiv = $(this).attr("data-target");
                var height = $(thisdiv).children('.panel-body').height();

                if ($(this).hasClass('state-open') && !$(this).hasClass('collapsed')) {
                    $(this).addClass('collapsed');
                    $(this).removeClass('state-open');
                    $(thisdiv).css({
                        'height': '0px',
                        'transition': 'all 0.3s linear 0s'
                    });
                } else {
                    $(thisdiv).ariaExpanded = true;
                    $(thisdiv).addClass('in');
                    $(this).ariaExpanded = true;
                    $(this).removeClass('collapsed');
                    $(this).addClass('state-open');
                    $(thisdiv).css({
                        'height': height + 30,
                        'transition': 'all 0.3s linear 0s'
                    });
                }
            });


            //console.log(this.transformUtmToGeographic([539884, 4942158],32));
            //console.log(this.transformUtmToGeographic([497226.740, 2142017.420],32));

            //console.log(this.transformUtmToGeographicBard({x: 539884,y: 4942158,zone: 32}, 32));
            //console.log(this.transformUtmToGeographicBard({x: 539884,y: 4942158}, 32));
        
    }

    transformUtmToGeographicBard(coordenadas_utm: any, zone: number): string {
        const proj4jsProj = proj4('+proj=utm +zone=' + zone + ' +ellps=WGS84 +datum=WGS84 +units=m');
        const coords = proj4(proj4jsProj, coordenadas_utm);
        //return `${coords.y}, ${coords.x}`;
        return coords;

    }

    transformUtmToGeographic(coordenadas_utm: any, zone: number): any {

        var utm = "+proj=utm +zone="+ zone;
        var wgs84 = "+proj=longlat +ellps=WGS84 +datum=WGS84 +no_defs";
        //proj4(utm,wgs84,[Este (x), Norte (y)])
        var coords = proj4(utm,wgs84,coordenadas_utm);
        return coords;

    }

    ngAfterViewInit(){
        // Init Tooltips
        $('[rel="tooltip"]').tooltip();

    }

    initTable(){
    //ngAfterViewInit(){

        $('#datatable-individuos').DataTable({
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
    
    atras(): void {
        this.selectObj = null;
        this.selectObjIndex = null;
        this.flag_vista = 1;

        this.scroll_to('id_scroll');

        /*setTimeout(()=>{
            // window.scroll(0,0);

           // window.scroll({ 
           //   //top: document.documentElement.scrollHeight, 
           //   top: 0,
           //   left: 0, 
           //   behavior: 'smooth' 
           // });

           // window.scrollBy({
           //    top: -100,
           //    left: 0,
           //    behavior: 'smooth'
           //  });

            // const element = document.getElementById('mi-elemento');

            // window.scroll({
            //   top: element.offsetTop,
            //   left: 0,
            //   behavior: 'smooth'
            // });

            //or document.body.scrollTop = 0;
            //document.querySelector('body').scrollTo(0,0)

          // Hack: Scrolls to top of Page after page view initialized
          let id_scroll = document.getElementById('id_scroll');
          if (id_scroll !== null) {
            id_scroll.scrollIntoView();
            id_scroll = null;
          }  

        },350);*/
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

      this.api_serv.getQuery(`individuos`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado = data.coleccion;
          Swal.close ();

          if(that.listado.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay individuos registrados.',
              icon: 'info',
            });
          }

          that.dataTable = {
            headerRow: [ 'No', 'Especie', 'DN (cm)', 'AL (m)', 'Actions' ],
            footerRow: [ 'No', 'Especie', 'DN (cm)', 'AL (m)', 'Actions' ],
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

          that.getCatEspecies();
          that.getCatalogos();

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    //especies_arboles
    getCatEspecies(){

      var datos = {};

      var that = this;

      this.api_serv.getQuery(`especies_arboles`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.cat_especies = data.coleccion;

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    getCatalogos(){

      var datos = {};

      var that = this;

      this.api_serv.getQuery(`individuos/get/catalogos_crud`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.cat_tipos_areas_verdes = data.cat_tipos_areas_verdes;
          that.cat_formas_sitios = data.cat_formas_sitios;
          that.cat_condiciones_sitios = data.cat_condiciones_sitios;
          that.cat_niveles_afectacion = data.cat_niveles_afectacion;
          that.cat_dominancias = data.cat_dominancias;
          that.cat_edades = data.cat_edades;
          that.cat_c_fitosanitarias = data.cat_c_fitosanitarias;
          that.cat_c_follaje = data.cat_c_follaje;
          that.cat_danos_fisicos = data.cat_danos_fisicos;
          that.cat_otros = data.cat_otros;

          for (var i = 0; i < that.cat_c_fitosanitarias.length; ++i) {
              that.cat_c_fitosanitarias[i].checked = false;
          }
          for (var i = 0; i < that.cat_c_follaje.length; ++i) {
              that.cat_c_follaje[i].checked = false;
          }
          for (var i = 0; i < that.cat_danos_fisicos.length; ++i) {
              that.cat_danos_fisicos[i].checked = false;
          }
          for (var i = 0; i < that.cat_otros.length; ++i) {
              that.cat_otros[i].checked = false;
          }

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    aCrear(): void {
        this.accion = 0;
        this.crearForm(0);

        for (var i = 0; i < this.cat_c_fitosanitarias.length; ++i) {
          this.cat_c_fitosanitarias[i].checked = false;
        }
        for (var i = 0; i < this.cat_c_follaje.length; ++i) {
          this.cat_c_follaje[i].checked = false;
        }
        for (var i = 0; i < this.cat_danos_fisicos.length; ++i) {
          this.cat_danos_fisicos[i].checked = false;
        }
        for (var i = 0; i < this.cat_otros.length; ++i) {
          this.cat_otros[i].checked = false;
        }

        this.flag_vista = 2;
        this.scroll_to('id_scroll');
        
   
    }

    aEditar(item, index: number): void {
        this.accion = 1;
        this.crearForm(1);

        //this.selectObj = Object.assign({},obj);
        this.selectObj = JSON.parse(JSON.stringify(item));
        this.selectObjIndex = index;

        //this.flag_vista = 2;
        this.getIndividuo();
    }

    //accion 0=crear 1=editar
    crearForm(accion : number = 0) {

        this.accion = accion;
        this.myForm = this.fb.group({

          //numero  : ['', [ Validators.required, Validators.min(1) ]  ],

          utm_a_1  : ['', [ Validators.required ]  ],

          utm_b_1  : ['', [ Validators.required ]  ],

          utm_zona  : ['', [ Validators.required, Validators.compose([Validators.min(1),Validators.max(60)]) ]  ],

          lat  : ['', [ Validators.required ]  ],
          lng  : ['', [ Validators.required ]  ],
          lat2  : [{value:'', disabled: true}, [ Validators.required ]  ],
          lng2  : [{value:'', disabled: true}, [ Validators.required ]  ],

          diametro_normal  : ['', [ Validators.required, Validators.min(0) ]  ],
          altura_total  : ['', [ Validators.required, Validators.min(0) ]  ],

          tipo_area_verde_id  : ['', [ Validators.required ]  ],
          forma_sitio_id  : ['4', [ Validators.required ]  ],
          condicion_sitio_id  : ['', [ Validators.required ]  ],

          especie_id  : ['', [ Validators.required ]  ],
          nivel_afectacion_id  : ['', [ Validators.required ]  ],
          dominancia_id  : ['', [ Validators.required ]  ],
          edad_id  : ['', [ Validators.required ]  ],

          observaciones  : ['', [ Validators.maxLength(3000) ]  ],

          atributos_part  : ['', [ Validators.maxLength(3000) ]  ],
          
        }); 

    }

    cargarDataMyForm(){

        //this.myForm.patchValue({numero : ''});
        this.myForm.patchValue({utm_a_1 : ''});
        this.myForm.patchValue({utm_b_1 : ''});
        this.myForm.patchValue({utm_zona : ''});
        this.myForm.patchValue({lat : ''});
        this.myForm.patchValue({lng : ''});
        this.myForm.patchValue({lat2 : ''});
        this.myForm.patchValue({lng2 : ''});
        this.myForm.patchValue({diametro_normal : ''});
        this.myForm.patchValue({altura_total : ''});
        this.myForm.patchValue({tipo_area_verde_id : ''});
        this.myForm.patchValue({forma_sitio_id : '4'});
        this.myForm.patchValue({condicion_sitio_id : ''});
        this.myForm.patchValue({especie_id : ''});
        this.myForm.patchValue({nivel_afectacion_id : ''});
        this.myForm.patchValue({dominancia_id : ''});
        this.myForm.patchValue({edad_id : ''});
        this.myForm.patchValue({observaciones : ''});
        this.myForm.patchValue({atributos_part : ''});

        for (var i = 0; i < this.cat_c_fitosanitarias.length; ++i) {
          this.cat_c_fitosanitarias[i].checked = false;
        }
        for (var i = 0; i < this.cat_c_follaje.length; ++i) {
          this.cat_c_follaje[i].checked = false;
        }
        for (var i = 0; i < this.cat_danos_fisicos.length; ++i) {
          this.cat_danos_fisicos[i].checked = false;
        }
        for (var i = 0; i < this.cat_otros.length; ++i) {
          this.cat_otros[i].checked = false;
        }
        
        Object.values( this.myForm.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    // get numeroNoValido() {
    //     return this.myForm.get('numero').invalid && this.myForm.get('numero').touched;
    // }

    get utm_a_1NoValido() {
        return this.myForm.get('utm_a_1').invalid && this.myForm.get('utm_a_1').touched;
    }

    get utm_b_1NoValido() {
        return this.myForm.get('utm_b_1').invalid && this.myForm.get('utm_b_1').touched;
    }

    get utm_zonaNoValido() {
        return this.myForm.get('utm_zona').invalid && this.myForm.get('utm_zona').touched;
    }

    get lat2NoValido() {
        return this.myForm.get('lat').invalid && this.myForm.get('lat').touched;
    }

    get lng2NoValido() {
        return this.myForm.get('lng').invalid && this.myForm.get('lng').touched;
    }

    get diametro_normalNoValido() {
        return this.myForm.get('diametro_normal').invalid && this.myForm.get('diametro_normal').touched;
    }

    get altura_totalNoValido() {
        return this.myForm.get('altura_total').invalid && this.myForm.get('altura_total').touched;
    }

    get tipo_area_verde_idNoValido() {
        return this.myForm.get('tipo_area_verde_id').invalid && this.myForm.get('tipo_area_verde_id').touched;
    }

    get forma_sitio_idNoValido() {
        return this.myForm.get('forma_sitio_id').invalid && this.myForm.get('forma_sitio_id').touched;
    }

    get condicion_sitio_idNoValido() {
        return this.myForm.get('condicion_sitio_id').invalid && this.myForm.get('condicion_sitio_id').touched;
    }

    get especie_idNoValido() {
        return this.myForm.get('especie_id').invalid && this.myForm.get('especie_id').touched;
    }

    get nivel_afectacion_idNoValido() {
        return this.myForm.get('nivel_afectacion_id').invalid && this.myForm.get('nivel_afectacion_id').touched;
    }

    get dominancia_idNoValido() {
        return this.myForm.get('dominancia_id').invalid && this.myForm.get('dominancia_id').touched;
    }

    get edad_idNoValido() {
        return this.myForm.get('edad_id').invalid && this.myForm.get('edad_id').touched;
    }

    get observacionesNoValido() {
        return this.myForm.get('observaciones').invalid && this.myForm.get('observaciones').touched;
    }

    get atributos_partNoValido() {
        return this.myForm.get('atributos_part').invalid && this.myForm.get('atributos_part').touched;
    }

    guardar(): void {
        console.log( this.myForm );
        console.log( this.cat_c_fitosanitarias );
        console.log( this.cat_c_follaje );
        console.log( this.cat_danos_fisicos );
        console.log( this.cat_otros );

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

          if (this.accion == 0) {
            this.crear();
          }else if (this.accion == 1) {
            this.editar();
          }
          
        }
    }

    crear(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el individuo`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                let c_fitosanitarias = [];
                let c_follaje = [];
                let danos_fisicos = [];
                let otros = [];  

                for (var i = 0; i < this.cat_c_fitosanitarias.length; ++i) {
                  if(this.cat_c_fitosanitarias[i].checked){
                      c_fitosanitarias.push(this.cat_c_fitosanitarias[i]);
                  }
                }
                for (var i = 0; i < this.cat_c_follaje.length; ++i) {
                  if(this.cat_c_follaje[i].checked){
                      c_follaje.push(this.cat_c_follaje[i]);
                  }
                }
                for (var i = 0; i < this.cat_danos_fisicos.length; ++i) {
                  if(this.cat_danos_fisicos[i].checked){
                      danos_fisicos.push(this.cat_danos_fisicos[i]);
                  }
                }
                for (var i = 0; i < this.cat_otros.length; ++i) {
                  if(this.cat_otros[i].checked){
                      otros.push(this.cat_otros[i]);
                  }
                }
   
                var datos= {
                  //numero  : this.myForm.value.numero,
                  utm_a_1  : this.myForm.value.utm_a_1,
                  utm_b_1  : this.myForm.value.utm_b_1,
                  utm_zona  : this.myForm.value.utm_zona,
                  lat  : this.myForm.value.lat,
                  lng  : this.myForm.value.lng,
                  diametro_normal  : this.myForm.value.diametro_normal,
                  altura_total  : this.myForm.value.altura_total,
                  tipo_area_verde_id  : this.myForm.value.tipo_area_verde_id,
                  forma_sitio_id  : this.myForm.value.forma_sitio_id,
                  condicion_sitio_id  : this.myForm.value.condicion_sitio_id,
                  especie_id  : this.myForm.value.especie_id,
                  nivel_afectacion_id  : this.myForm.value.nivel_afectacion_id,
                  dominancia_id  : this.myForm.value.dominancia_id,
                  edad_id  : this.myForm.value.edad_id,
                  observaciones  : this.myForm.value.observaciones,
                  atributos_part  : this.myForm.value.atributos_part,
                  c_fitosanitarias  : JSON.stringify(c_fitosanitarias),
                  c_follaje  : JSON.stringify(c_follaje),
                  danos_fisicos  : JSON.stringify(danos_fisicos),
                  otros  : JSON.stringify(otros)
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('individuos', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.dataTable.dataRows.push(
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

    editar(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el individuo`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                let c_fitosanitarias = [];
                let c_follaje = [];
                let danos_fisicos = [];
                let otros = [];  

                for (var i = 0; i < this.cat_c_fitosanitarias.length; ++i) {
                  if(this.cat_c_fitosanitarias[i].checked){
                      c_fitosanitarias.push(this.cat_c_fitosanitarias[i]);
                  }
                }
                for (var i = 0; i < this.cat_c_follaje.length; ++i) {
                  if(this.cat_c_follaje[i].checked){
                      c_follaje.push(this.cat_c_follaje[i]);
                  }
                }
                for (var i = 0; i < this.cat_danos_fisicos.length; ++i) {
                  if(this.cat_danos_fisicos[i].checked){
                      danos_fisicos.push(this.cat_danos_fisicos[i]);
                  }
                }
                for (var i = 0; i < this.cat_otros.length; ++i) {
                  if(this.cat_otros[i].checked){
                      otros.push(this.cat_otros[i]);
                  }
                }
   
                var datos= {
                  //numero  : this.myForm.value.numero,
                  utm_a_1  : this.myForm.value.utm_a_1,
                  utm_b_1  : this.myForm.value.utm_b_1,
                  utm_zona  : this.myForm.value.utm_zona,
                  lat  : this.myForm.value.lat,
                  lng  : this.myForm.value.lng,
                  diametro_normal  : this.myForm.value.diametro_normal,
                  altura_total  : this.myForm.value.altura_total,
                  tipo_area_verde_id  : this.myForm.value.tipo_area_verde_id,
                  forma_sitio_id  : this.myForm.value.forma_sitio_id,
                  condicion_sitio_id  : this.myForm.value.condicion_sitio_id,
                  especie_id  : this.myForm.value.especie_id,
                  nivel_afectacion_id  : this.myForm.value.nivel_afectacion_id,
                  dominancia_id  : this.myForm.value.dominancia_id,
                  edad_id  : this.myForm.value.edad_id,
                  observaciones  : this.myForm.value.observaciones,
                  atributos_part  : this.myForm.value.atributos_part,
                  c_fitosanitarias  : JSON.stringify(c_fitosanitarias),
                  c_follaje  : JSON.stringify(c_follaje),
                  danos_fisicos  : JSON.stringify(danos_fisicos),
                  otros  : JSON.stringify(otros)
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`individuos/${ this.selectObj.id }`, datos)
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
                        //that.dataTable.dataRows[i].numero = that.myForm.value.numero;
                        that.dataTable.dataRows[i].diametro_normal = that.myForm.value.diametro_normal;
                        that.dataTable.dataRows[i].altura_total = that.myForm.value.altura_total;
                        that.dataTable.dataRows[i].especie_id = that.myForm.value.especie_id;
                        that.dataTable.dataRows[i].especie = data.registro.especie;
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
          text: `Está seguro que desea eliminar el individuo # ${ this.selectObj.id }`,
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

                this.api_serv.deleteQuery(`individuos/${ this.selectObj.id }`)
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

    cat_c_fitosanitariasSel(item){
        item.checked = !item.checked; 
    }

    cat_c_follajeSel(item){
        item.checked = !item.checked; 
    }

    cat_danos_fisicosSel(item){
        item.checked = !item.checked; 
    }

    cat_otrosSel(item){
        item.checked = !item.checked; 
    }

    coordsKeyUp(){
        this.getCoordenadasGeo();
    }

    getCoordenadasGeo(){
        let utm_a_1 = this.myForm.value.utm_a_1;
        let utm_b_1 = this.myForm.value.utm_b_1;
        let utm_zona = this.myForm.value.utm_zona;

        if(
            utm_zona >= 1 && utm_zona <= 60 &&
            utm_a_1 != '' && utm_a_1 != null &&
            utm_b_1 != '' && utm_b_1 != null 
          ){

            let coords = this.transformUtmToGeographic([utm_a_1, utm_b_1],utm_zona)

            this.myForm.patchValue({lat : coords[1]});
            this.myForm.patchValue({lng : coords[0]});

            this.myForm.patchValue({lat2 : coords[1]});
            this.myForm.patchValue({lng2 : coords[0]});

        }else{
            this.myForm.patchValue({lat : ''});
            this.myForm.patchValue({lng : ''});

            this.myForm.patchValue({lat2 : ''});
            this.myForm.patchValue({lng2 : ''});
        }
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

      this.api_serv.getQuery(`individuos/${this.selectObj.id}`)
      .subscribe({
        next(data : any) {
          console.log(data);

            let obj = data.registro;

            //that.myForm.patchValue({numero : obj.numero});
            that.myForm.patchValue({utm_a_1 : obj.utm_a_1});
            that.myForm.patchValue({utm_b_1 : obj.utm_b_1});
            that.myForm.patchValue({utm_zona : obj.utm_zona});
            that.myForm.patchValue({lat : obj.lat});
            that.myForm.patchValue({lng : obj.lng});
            that.myForm.patchValue({lat2 : obj.lat});
            that.myForm.patchValue({lng2 : obj.lng});
            that.myForm.patchValue({diametro_normal : obj.diametro_normal});
            that.myForm.patchValue({altura_total : obj.altura_total});
            that.myForm.patchValue({tipo_area_verde_id : obj.tipo_area_verde_id});
            that.myForm.patchValue({forma_sitio_id : obj.forma_sitio_id});
            that.myForm.patchValue({condicion_sitio_id : obj.condicion_sitio_id});
            that.myForm.patchValue({especie_id : obj.especie_id});
            that.myForm.patchValue({nivel_afectacion_id : obj.nivel_afectacion_id});
            that.myForm.patchValue({dominancia_id : obj.dominancia_id});
            that.myForm.patchValue({edad_id : obj.edad_id});
            that.myForm.patchValue({observaciones : obj.observaciones});
            that.myForm.patchValue({atributos_part : obj.atributos_part});

            for (var i = 0; i < that.cat_c_fitosanitarias.length; ++i) {
              that.cat_c_fitosanitarias[i].checked = false;
              for (var j = 0; j < obj.c_fitosanitarias.length; ++j) {
                  if(that.cat_c_fitosanitarias[i].id == obj.c_fitosanitarias[j].id){
                      that.cat_c_fitosanitarias[i].checked = true;
                  }
              }
            }
            for (var i = 0; i < that.cat_c_follaje.length; ++i) {
              that.cat_c_follaje[i].checked = false;
              for (var j = 0; j < obj.c_follaje.length; ++j) {
                  if(that.cat_c_follaje[i].id == obj.c_follaje[j].id){
                      that.cat_c_follaje[i].checked = true;
                  }
              }
            }
            for (var i = 0; i < that.cat_danos_fisicos.length; ++i) {
              that.cat_danos_fisicos[i].checked = false;
              for (var j = 0; j < obj.danos_fisicos.length; ++j) {
                  if(that.cat_danos_fisicos[i].id == obj.danos_fisicos[j].id){
                      that.cat_danos_fisicos[i].checked = true;
                  }
              }
            }
            for (var i = 0; i < that.cat_otros.length; ++i) {
              that.cat_otros[i].checked = false;
              for (var j = 0; j < obj.otros.length; ++j) {
                  if(that.cat_otros[i].id == obj.otros[j].id){
                      that.cat_otros[i].checked = true;
                  }
              }
            }


            that.flag_vista = 2;
            that.scroll_to('id_scroll');

            Swal.close ();

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    

  
}
