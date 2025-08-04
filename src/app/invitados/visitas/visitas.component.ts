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
    selector: 'visitas-cmp',
    templateUrl: 'visitas.component.html',
    styleUrls: ['./visitas.component.css'],
})



export class VisitasComponent implements OnInit{
    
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
        {nivel:'Básico'},
        {nivel:'Medio Superior'},
        {nivel:'Superior'},
    ];

    months = [
      { name: 'Enero', value: 1 },
      { name: 'Febrero', value: 2 },
      { name: 'Marzo', value: 3 },
      { name: 'Abril', value: 4 },
      { name: 'Mayo', value: 5 },
      { name: 'Junio', value: 6 },
      { name: 'Julio', value: 7 },
      { name: 'Agosto', value: 8 },
      { name: 'Septiembre', value: 9 },
      { name: 'Octubre', value: 10 },
      { name: 'Noviembre', value: 11 },
      { name: 'Diciembre', value: 12 }
    ];

    years = [];

    selectedMonth: number;
    selectedYear: number;

    constructor(
        private api_serv: APIService,
        private http: HttpClient,
        private fb: FormBuilder,
        private _location: Location,
    )
    {
      localStorage.setItem('ruta_login', '0');

      var fecha = new Date();
      //var fecha = Date.now();
      //this.selectedDay = fecha.getDate();
      this.selectedMonth = fecha.getMonth() + 1;
      this.selectedYear = fecha.getFullYear();

      this.years.push(this.selectedYear);
      for (var i = 1; i < 3; i++) {
        this.years.push(this.selectedYear - i);
      }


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

        $('#datatable-visitas').DataTable({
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

      const mes = this.selectedMonth;
      const anio = this.selectedYear;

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

      this.api_serv.getQuery(`usuarios/visitas?mes=${ mes }&anio=${ anio }`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.listado = data.coleccion;
          Swal.close ();

          if(that.listado.length == 0){
            Swal.fire({
              title: 'Info',
              text: 'No hay visitas registradas en esta fecha.',
              icon: 'info',
            });
          }else{
            for (var i = 0; i < that.listado.length; ++i) {

              that.listado[i].user.status = that.listado[i].user.status === 1 ? true : false;

            }

            that.dataTable = {
              headerRow: [ 'Fecha', 'Hora', 'Nombre', 'Teléfono', 'Email' ],
              footerRow: [ 'Fecha', 'Hora', 'Nombre', 'Teléfono', 'Email' ],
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

 



}
