import { Component, OnInit } from '@angular/core';

//Mis imports
import { APIService } from '../../services/API/API.service';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import Swal from 'sweetalert2';

import { Location } from '@angular/common';

declare var $:any;

declare interface DataTable {
    headerRow: string[];
    footerRow: string[];
    dataRows: any[];
}

@Component({
    selector: 'usuarios-cmp',
    templateUrl: 'usuarios.component.html',
    styleUrls: ['./usuarios.component.css'],
})



export class UsuariosComponent implements OnInit{
    
    flag_vista = 1;
    myForm: FormGroup;
    accion : any = null; //0=crear 1=editar

    public dataTable: DataTable;

    public listado: any = [];
    public listadoCopy: any = [];

    selectObj : any = null;
    selectObjIndex : number = null;

    flag_table = false;

    niveles_estudio = [
        {nivel:'Bachillerato'},
        {nivel:'Profesional técnico'},
        {nivel:'Licienciatura'},
        {nivel:'Ingeniería'},
        {nivel:'Maestría'},
        {nivel:'Doctorado'},
    ];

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

    ngOnInit(){
        // this.dataTable = {
        //     headerRow: [ 'Nombre', 'Telefono', 'Email', 'Actions' ],
        //     footerRow: [ 'Nombre', 'Telefono', 'Email', 'Actions' ],
        //     dataRows: [
        //         // ['Airi Satou', '2013', '99,225'],
        //         // ['Angelica Ramos', '2012', '89,241'],
        //         // ['Ashton Cox', '2010', '92,144'],
        //     ]
        //  };
        this.getLista();
    }

    initTable(){
    //ngAfterViewInit(){

        $('#datatable-invitados').DataTable({
            "pagingType": "full_numbers",
            "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
            responsive: false,
            language: {
            search: "_INPUT_",
            searchPlaceholder: "Buscar",
            url: "//cdn.datatables.net/plug-ins/1.12.1/i18n/es-ES.json",
            }

        });


        // var table = $('#datatable-jefe-finanzas').DataTable();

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

      this.api_serv.getQuery(`usuarios/filter_rol/6`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado = data.usuarios;
          Swal.close ();

          if(that.listado.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay usuarios registrados.',
              icon: 'info',
            });
          }else{
            for (var i = 0; i < that.listado.length; ++i) {

              that.listado[i].status = that.listado[i].status === 1 ? true : false;

            }

            that.dataTable = {
              headerRow: [ 'Fecha', 'Nombre', 'Teléfono', 'Email', 'Aprobado', 'Actions' ],
              footerRow: [ 'Fecha', 'Nombre', 'Teléfono', 'Email', 'Aprobado', 'Actions' ],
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

          }

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

  atras(): void {
    this.selectObj = null;
    this.selectObjIndex = null;
    this.flag_vista = 1;

    this.scroll_to('id_scroll');
  }

  aCrear(): void {
    this.accion = 0;
    this.crearForm(0);

    this.flag_vista = 2;
    this.scroll_to('id_scroll');
  }

  aEditar(item, index: number): void {
    this.accion = 1;
    this.crearForm(1);

    //this.selectObj = Object.assign({},obj);
    this.selectObj = JSON.parse(JSON.stringify(item));
    this.selectObjIndex = index;

    this.myForm.patchValue({nombre : this.selectObj.nombre});
    this.myForm.patchValue({telefono : this.selectObj.telefono});
    this.myForm.patchValue({edad : this.selectObj.edad});
    this.myForm.patchValue({nivel_estudios : this.selectObj.nivel_estudios});
    this.myForm.patchValue({institucion : this.selectObj.institucion});
    this.myForm.patchValue({email : this.selectObj.email});
    this.myForm.patchValue({password : ''});
    this.myForm.patchValue({password2 : ''});
    

    this.flag_vista = 2;
    this.scroll_to('id_scroll');
  }

    //accion 0=crear 1=editar
    crearForm(accion : number = 0) {

      if (accion == 0) {

        this.myForm = this.fb.group({
            email  : ['', [ Validators.required, Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$')] ],
            password  : ['', [ Validators.required, Validators.maxLength(50) ]  ],       
            password2  : ['', [ Validators.required, Validators.maxLength(50) ]  ],   
            nombre  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
            edad  : ['', [ Validators.required, Validators.min(1) ]  ],
            telefono  : ['', [ Validators.required, Validators.compose([Validators.minLength(10),Validators.maxLength(10)]), Validators.pattern('^[0-9]+$') ]  ],
            nivel_estudios  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
            institucion  : ['', [ Validators.required, Validators.maxLength(1000) ]  ],

        }); 

      }else{
        this.accion = accion;
        this.myForm = this.fb.group({

          email  : ['', [ Validators.required, Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$')] ],
          password  : ['', [ Validators.maxLength(50) ]  ],       
          password2  : ['', [ Validators.maxLength(50) ]  ],   
          nombre  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          edad  : ['', [ Validators.required, Validators.min(1) ]  ],
          telefono  : ['', [ Validators.required, Validators.compose([Validators.minLength(10),Validators.maxLength(10)]), Validators.pattern('^[0-9]+$') ]  ],
          nivel_estudios  : ['', [ Validators.required, Validators.maxLength(250) ]  ],
          institucion  : ['', [ Validators.required, Validators.maxLength(1000) ]  ],
          
        }); 
      }
      

    }

    emailKeyup(){
        let minus = this.myForm.value.email;
        minus = minus.toString().toLowerCase();
        this.myForm.patchValue({email : minus});
    }

    cargarDataMyForm(){

        this.myForm.patchValue({nombre : ''});
        this.myForm.patchValue({edad : ''});
        this.myForm.patchValue({telefono : ''});
        this.myForm.patchValue({nivel_estudios : ''});
        this.myForm.patchValue({institucion : ''});
        this.myForm.patchValue({email : ''});
        this.myForm.patchValue({password : ''});
        this.myForm.patchValue({password2 : ''});
        
        Object.values( this.myForm.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get emailNoValido() {
        return this.myForm.get('email').invalid && this.myForm.get('email').touched
    }

    get passwordNoValido() {
        return this.myForm.get('password').invalid && this.myForm.get('password').touched
    }

    get password2NoValido() {
        const password = this.myForm.get('password').value;
        const password2 = this.myForm.get('password2').value;

        return ( password === password2 ) ? false : true;
    }

    get nombreNoValido() {
        return this.myForm.get('nombre').invalid && this.myForm.get('nombre').touched
    }

    get edadNoValido() {
        return this.myForm.get('edad').invalid && this.myForm.get('edad').touched
    }

    get telefonoNoValido() {
        return this.myForm.get('telefono').invalid && this.myForm.get('telefono').touched
    }

    get nivel_estudiosNoValido() {
        return this.myForm.get('nivel_estudios').invalid && this.myForm.get('nivel_estudios').touched
    }

    get institucionNoValido() {
        return this.myForm.get('institucion').invalid && this.myForm.get('institucion').touched
    }

    guardar(): void {
        console.log( this.myForm );

        let password_valid = (this.myForm.value.password==this.myForm.value.password2)?true:false;

        if (this.myForm.invalid || !password_valid) {

          if(!password_valid){
            Swal.fire({
              title: 'Warning',
              text: 'Los passwords son diferentes',
              icon: 'warning'
            });
          }else{
            Swal.fire({
              title: 'Warning',
              text: 'Completa los campos requeridos',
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
          text: `Está seguro que desea crear el usuario`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  nombre  : this.myForm.value.nombre,
                  telefono  : this.myForm.value.telefono,
                  email  : this.myForm.value.email,
                  password  : this.myForm.value.password,
                  rol  : 5
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('usuarios/crear_empleado', datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.dataTable.dataRows.push(
                      data.usuario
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
          text: `Está seguro que desea editar el usuario`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

              let password = '';
              if(this.myForm.value.password==this.myForm.value.password2){
                password = this.myForm.value.password;
              }
   
                var datos= {
                  nombre  : this.myForm.value.nombre,
                  edad  : this.myForm.value.edad,
                  telefono  : this.myForm.value.telefono,
                  nivel_estudios  : this.myForm.value.nivel_estudios,
                  institucion  : this.myForm.value.institucion,
                  email  : this.myForm.value.email,
                  password  : password
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`usuarios/${ this.selectObj.id }`, datos)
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
                        that.dataTable.dataRows[i].nombre = that.myForm.value.nombre;
                        that.dataTable.dataRows[i].telefono = that.myForm.value.telefono;
                        that.dataTable.dataRows[i].email = that.myForm.value.email;
                        that.dataTable.dataRows[i].edad = that.myForm.value.edad;
                        that.dataTable.dataRows[i].nivel_estudios = that.myForm.value.nivel_estudios;
                        that.dataTable.dataRows[i].institucion = that.myForm.value.institucion;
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
          text: `Está seguro que desea eliminar el usuario ${ this.selectObj.nombre }`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.deleteQuery(`usuarios/${ this.selectObj.id }`)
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

    onSwitchChange(event: any,index: number) {
      // console.log(`Switch state changed to: ${this.dataTable.dataRows[0].status}`);
      // console.log(`index ${index}`);

      let status = this.dataTable.dataRows[index].status === true ? 1 : 0;
      let id = this.dataTable.dataRows[index].id;

      this.updateStatus(id,status);
    }

    updateStatus(id,status){

      var datos= {
        status  : status,
      };

      Swal.fire({
        title: 'Espere',
        text: 'Ejecutando...',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();

      var that = this;

      this.api_serv.putQuery(`usuarios/update_status/${ id }`, datos)
      .subscribe({
        next(data : any) {
          console.log(data);

          Swal.fire({
            title: 'Info',
            text: data.message,
            icon: 'info',
          });

          for (var i = 0; i < that.dataTable.dataRows.length; ++i) {
            if(that.dataTable.dataRows[i].id == id){
              that.dataTable.dataRows[i].status = status;
            }
          }

          that.atras();

        },
        error(msg) {
          console.log(msg);
          //console.log(msg.error.error);
          that.tratarError(msg);

          for (var i = 0; i < that.dataTable.dataRows.length; ++i) {
            if(that.dataTable.dataRows[i].id == id){
              that.dataTable.dataRows[i].status = !status;
            }
          }

        }
      });

                
    }



}
