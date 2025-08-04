import { Component, OnInit, OnDestroy } from '@angular/core';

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
    selector: 'tipos-danios-cmp',
    templateUrl: 'tipos-danios.component.html',
    styleUrls: ['./tipos-danios.component.css'],
})



export class TiposDaniosComponent implements OnInit, OnDestroy {
    
    flag_vista = 1;
    myForm: FormGroup;
    accion : any = null; //0=crear 1=editar

    public dataTable: DataTable;

    public listado: any = [];
    public listadoCopy: any = [];

    selectObj : any = null;
    selectObjIndex : number = null;

    flag_table = false;

    public tableDataTipos: DataTable;

    myForm2: FormGroup;
    accion2 : any = null; //0=crear 1=editar

    selectObj2 : any = null;
    selectObj2Index : number = null;

    constructor(
        private api_serv: APIService,
        private http: HttpClient,
        private fb: FormBuilder,
        private _location: Location,
    )
    {
      localStorage.setItem('ruta_login', '0');

        this.crearForm(0);
        this.crearForm2(0);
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

        this.tableDataTipos = {
            headerRow: [ 'Descripción', '' ],
            footerRow: [ 'Descripción', '' ],
            dataRows: [
                
            ]
        };

        this.getLista();
    }

    ngOnDestroy() {
      // acciones de destrucción
      this.closeModal('#myModal');
    }

    initTable(){
    //ngAfterViewInit(){

        $('#datatable-cat-tratamientos').DataTable({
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

    openModal(modal_id){
      $(modal_id).modal('show');
    }

    closeModal(modal_id){
      $(modal_id).modal('hide');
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

      this.api_serv.getQuery(`cat_danios`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado = data.coleccion;
          Swal.close ();

          if(that.listado.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'Actualmente no hay registros.',
              icon: 'info',
            });
          }

          that.dataTable = {
            headerRow: [ 'Tipo', 'Actions' ],
            footerRow: [ 'Tipo', 'Actions' ],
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

  atras(): void {
    this.selectObj = null;
    this.selectObjIndex = null;
    this.flag_vista = 1;
  }

  aCrear(): void {
    this.accion = 0;
    this.crearForm(0);

    this.tableDataTipos.dataRows = [];

    this.flag_vista = 2;
  }

  aEditar(item, index: number): void {
    this.accion = 1;
    this.crearForm(1);

    //this.selectObj = Object.assign({},obj);
    this.selectObj = JSON.parse(JSON.stringify(item));
    this.selectObjIndex = index;

    this.tableDataTipos.dataRows = [];

    this.getTiposDanios();

  }

    //accion 0=crear 1=editar
    crearForm(accion : number = 0) {

      this.accion = accion;
      this.myForm = this.fb.group({

        tipo  : ['', [ Validators.required, Validators.maxLength(500) ]  ],
        
      }); 

    }

    cargarDataMyForm(){

        this.myForm.patchValue({tipo : ''});
        
        Object.values( this.myForm.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get tipoNoValido() {
        return this.myForm.get('tipo').invalid && this.myForm.get('tipo').touched;
    }


    guardar(): void {
        console.log( this.myForm );

        if (this.myForm.invalid || this.tableDataTipos.dataRows.length == 0 ) {

          if(this.tableDataTipos.dataRows.length == 0){
            Swal.fire({
              title: 'Warning',
              text: 'El registro debe contener al menos un item',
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
          text: `Está seguro que desea crear el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  tipo  : this.myForm.value.tipo,
                  tipos  : JSON.stringify(this.tableDataTipos.dataRows)
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery('cat_danios', datos)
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
          text: `Está seguro que desea editar el registro`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  tipo  : this.myForm.value.tipo
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`cat_danios/${ this.selectObj.id }`, datos)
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
                        that.dataTable.dataRows[i].tipo = that.myForm.value.tipo;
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
          text: `Está seguro que desea eliminar el registro ${ this.selectObj.tipo }`,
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

                this.api_serv.deleteQuery(`cat_tratamientos/${ this.selectObj.id }`)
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

    getTiposDanios(){

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`cat_danios/${this.selectObj.id}`)
      .subscribe({
        next(data : any) {
          console.log(data);

            let obj = data.registro;

            that.myForm.patchValue({tipo : obj.tipo});
            that.tableDataTipos.dataRows = obj.tipos;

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

    aCrearItem(): void {
      this.accion2 = 0;
      this.crearForm2(0);

      this.openModal('#myModal');
    }

    aEditarItem(item, index: number): void {
      this.accion2 = 1;
      this.crearForm2(1);

      //this.selectObj = Object.assign({},obj);
      this.selectObj2 = JSON.parse(JSON.stringify(item));
      this.selectObj2Index = index;

      this.myForm2.patchValue({tipo : this.selectObj2.tipo});

      this.openModal('#myModal');

    }


    //accion 0=crear 1=editar
    crearForm2(accion : number = 0) {

      this.accion2 = accion;
      this.myForm2 = this.fb.group({

        tipo  : ['', [ Validators.required, Validators.maxLength(500) ]  ],
        
      }); 

    }

    cargarDataMyForm2(){

        this.myForm2.patchValue({tipo : ''});
        
        Object.values( this.myForm2.controls ).forEach( control => {
            
          if ( control instanceof FormGroup ) {
            Object.values( control.controls ).forEach( control => control.markAsUntouched() );
          } else {
            control.markAsUntouched();
          }

        });

    }

    get descNoValido() {
        return this.myForm2.get('tipo').invalid && this.myForm2.get('tipo').touched;
    }

    guardar2(): void {
        console.log( this.myForm2 );

        if (this.myForm2.invalid ) {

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

          if(this.accion == 0){
            if (this.accion2 == 0) {
              this.crearItemA();
            }else if (this.accion2 == 1) {
              this.editarItemA();
            }
          }else if(this.accion == 1){
            if (this.accion2 == 0) {
              this.crearItemB();
            }else if (this.accion2 == 1) {
              this.editarItemB();
            }
          }

          
          
        }
    }

    crearItemA(){

      let esta = false;
      for (var i = 0; i < this.tableDataTipos.dataRows.length; ++i) {
        if(this.tableDataTipos.dataRows[i].tipo == this.myForm2.value.tipo){
          esta = true;
          Swal.fire({
              title: 'Warning',
              text: 'Ya existe un Item con esa descripción',
              icon: 'warning'
            });
        }
      }

      if(!esta){
        this.tableDataTipos.dataRows.push({
          id : Date.now().toString(),
          tipo : this.myForm2.value.tipo
        });

        this.closeModal('#myModal');  
      }
      
    }

    editarItemA(){

      let esta = false;
      for (var i = 0; i < this.tableDataTipos.dataRows.length; ++i) {
        if(
          this.tableDataTipos.dataRows[i].id != this.selectObj2.id &&
          this.tableDataTipos.dataRows[i].tipo == this.myForm2.value.tipo
        ){
          esta = true;
          Swal.fire({
              title: 'Warning',
              text: 'Ya existe un otro Item con esa descripción',
              icon: 'warning'
            });
        }
      }

      if(!esta){
        for (var i = 0; i < this.tableDataTipos.dataRows.length; i++) {
          if (this.tableDataTipos.dataRows[i].id == this.selectObj2.id) {
            this.tableDataTipos.dataRows[i].tipo = this.myForm2.value.tipo;
          }
        }

        this.closeModal('#myModal');
      }

      
    }

    aEliminarItem(item, index: number): void {
      //this.selectObj = Object.assign({},obj);
      this.selectObj2 = JSON.parse(JSON.stringify(item));
      this.selectObj2Index = index;

      if(this.accion == 0){
        this.eliminarItemA();
      }else if(this.accion == 1){
        this.eliminarItemB();
      }

    }

    eliminarItemA(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el item`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                //that.listado.splice(that.selectObj2Index, 1);
                for (var i = 0; i < this.tableDataTipos.dataRows.length; ++i) {
                  if(this.tableDataTipos.dataRows[i].id == this.selectObj2.id){
                    this.tableDataTipos.dataRows.splice(i, 1);
                  }
                }

            }

        });
                
    }

    crearItemB(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea crear el item`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  tipo  : this.myForm2.value.tipo,
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.postQuery(`cat_danios_tipo/${ this.selectObj.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    that.tableDataTipos.dataRows.push(
                      data.registro
                    );

                    that.closeModal('#myModal');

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

    editarItemB(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea editar el item`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {
   
                var datos= {
                  tipo  : this.myForm2.value.tipo,
                };

                Swal.fire({
                  title: 'Espere',
                  text: 'Ejecutando...',
                  icon: 'info',
                  allowOutsideClick: false
                });
                Swal.showLoading();

                var that = this;

                this.api_serv.putQuery(`cat_danios_tipo/${ this.selectObj2.id }`, datos)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    for (var i = 0; i < that.tableDataTipos.dataRows.length; ++i) {
                      if(that.tableDataTipos.dataRows[i].id == that.selectObj2.id){
                        that.tableDataTipos.dataRows[i].tipo = that.myForm2.value.tipo;
                      }
                    }

                    that.closeModal('#myModal');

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

    eliminarItemB(){

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar el item`,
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

                this.api_serv.deleteQuery(`cat_danios_tipo/${ this.selectObj2.id }`)
                .subscribe({
                  next(data : any) {
                    console.log(data);

                    Swal.fire({
                      title: 'Info',
                      text: data.message,
                      icon: 'info',
                    });

                    //that.listado.splice(that.selectObjIndex, 1);
                    for (var i = 0; i < that.tableDataTipos.dataRows.length; ++i) {
                      if(that.tableDataTipos.dataRows[i].id == that.selectObj2.id){
                        that.tableDataTipos.dataRows.splice(i, 1);
                      }
                    }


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
