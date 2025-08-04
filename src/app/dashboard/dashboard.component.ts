import { Component, OnInit, AfterViewInit, HostListener, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { TableData } from '../lbd/lbd-table/lbd-table.component';
import { LegendItem, ChartType } from '../lbd/lbd-chart/lbd-chart.component';
import { Task } from '../lbd/lbd-task-list/lbd-task-list.component';

import * as Chartist from 'chartist';

//Mis imports
import { APIService } from '../services/API/API.service';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { FormGroupDirective, NgForm } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router, ActivatedRoute } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { Location } from '@angular/common';
import { SesionService } from '../services/sesion/sesion.service';
import { Map, marker, tileLayer, icon } from 'leaflet';

//import * as jspdf from 'jspdf';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

declare var $:any;

declare interface DataTable {
    headerRow: string[];
    //footerRow: string[];
    dataRows: any[];
}

declare var L:any;

@Component({
  selector: 'dashboard-cmp',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})

export class DashboardComponent implements OnInit, OnDestroy {


    termino_busqueda = '';

    public tableData3: TableData;

    public individuo = {
      id : null,
      numero : null,
      lat : null,
      lng : null
    };

    map : any = null;

    public tableDataEnCurso: DataTable;

    public tableDataDanios: DataTable;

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

    //Pie chart
    //single: any[];
    view: any[] = [700, 400];

    // options
    gradient: boolean = true;
    showLegend: boolean = true;
    showLabels: boolean = true;
    isDoughnut: boolean = false;

    //number card chart
    colorScheme1 = {
      domain: ['#133731', '#215749', '#377276', '#55a3a0']
    };

    single1 = [
      {
        "name": "Cargando...",
        "value": 0
      },
      {
        "name": "Cargando...",
        "value": 0
      },
      {
        "name": "Cargando...",
        "value": 0
      },
      {
        "name": "Cargando...",
        "value": 0
      }
    ];


    //Pie grid chart
    colorScheme2 = {
      domain: ['#4F6D4F', '#00b338', '#f9d600', '#fb0c06', '#000000']
    };

    single2 = [
      {
        "name": "Sin Tto.",
        "value": 0
      },
      {
        "name": "1.er Tercio",
        "value": 0
      },
      {
        "name": "2.do Tercio",
        "value": 0
      },
      {
        "name": "3.er Tercio",
        "value": 0
      },
      {
        "name": "Vencidos",
        "value": 0
      }
    ];

    user_rol = null;

    //para poder finalizar los tratamientos
    flag_vista = 1;
    myForm: FormGroup;
    accion : any = null; //0=crear 1=editar

    public listado: any = [];
    public listadoCopy: any = [];

    selectObj : any = null;
    selectObjIndex : number = null;

    flag_table = false;

    type : FormGroup;

    public tableData33: TableData;

    public individuo33 = {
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

    public tableData5: DataTable;

    public previsualizacionFin: string;
    public archivosFin: any = [];
    imagenFin : any = null;

    @ViewChild('fileInputImagenFin') fileInputImagenFin : ElementRef;

    infos = [
      'Se deben cargar de una a cinco imágenes como evidencia de la aplicación del tratamiento.'
    ];

    url_img : string = '';

    myForm2: FormGroup;

    danios = [];
    danio_items = [];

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

    public tableData6: DataTable;

    loading_map = false;

    myThumbnail = "../../../assets/img/individuos.PNG";
    myFullresImage = "../../../assets/img/individuos.PNG";

    @ViewChild('imageContainer', { static: true }) imageContainerRef: ElementRef<HTMLElement>;

    especies =
      [
        {
          "id": 1,
          "nombre_comun": "Roble",
          "nombre_cientifico": "Quercus robur",
          "count_individuos": 0
        },
        {
          "id": 15,
          "nombre_comun": "Cocotero",
          "nombre_cientifico": "Cocos nucifera",
          "count_individuos": 0
        },
        {
          "id": 45,
          "nombre_comun": "Olivo",
          "nombre_cientifico": "Olea europaea",
          "count_individuos": 1
        },
        {
          "id": 35,
          "nombre_comun": "Jacaranda",
          "nombre_cientifico": "Jacaranda mimosifolia",
          "count_individuos": 1
        },
        {
          "id": 34,
          "nombre_comun": "Acacia negra sin espinas",
          "nombre_cientifico": "Gleditsia triacanthos var. inermis",
          "count_individuos": 1
        },
        {
          "id": 32,
          "nombre_comun": "Albaricoque plateado",
          "nombre_cientifico": "Ginkgo biloba",
          "count_individuos": 1
        },
        {
          "id": 47,
          "nombre_comun": "Pahua",
          "nombre_cientifico": "Persea schiedeana",
          "count_individuos": 1
        },
        {
          "id": 30,
          "nombre_comun": "Higuera",
          "nombre_cientifico": "Ficus carica",
          "count_individuos": 1
        },
        {
          "id": 54,
          "nombre_comun": "Pino llanero",
          "nombre_cientifico": "Pinus herrerae",
          "count_individuos": 1
        },
        {
          "id": 26,
          "nombre_comun": "Eucalipto rojo",
          "nombre_cientifico": "Eucalyptus camaldulensis",
          "count_individuos": 1
        },
        {
          "id": 25,
          "nombre_comun": "Árbol de colorín",
          "nombre_cientifico": "Erytrina coralloides",
          "count_individuos": 1
        },
        {
          "id": 22,
          "nombre_comun": "Palma de la virgen",
          "nombre_cientifico": "Dioon edule",
          "count_individuos": 1
        },
        {
          "id": 41,
          "nombre_comun": "Palo colorado",
          "nombre_cientifico": "Luma apiculata",
          "count_individuos": 1
        },
        {
          "id": 17,
          "nombre_comun": "Cedros japones",
          "nombre_cientifico": "Cryptomeria japonica",
          "count_individuos": 1
        },
        {
          "id": 65,
          "nombre_comun": "Mezquite",
          "nombre_cientifico": "Prosopis laevigata",
          "count_individuos": 1
        },
        {
          "id": 14,
          "nombre_comun": "Naranjo",
          "nombre_cientifico": "Citrus x sinensis",
          "count_individuos": 1
        },
        {
          "id": 3,
          "nombre_comun": "Chirimoyo",
          "nombre_cientifico": "Annona cherimola",
          "count_individuos": 1
        },
        {
          "id": 73,
          "nombre_comun": "Encino prieto",
          "nombre_cientifico": "Quercus crassipes",
          "count_individuos": 1
        },
        {
          "id": 4,
          "nombre_comun": "Pino del Paraná",
          "nombre_cientifico": "Araucaria angustifolia",
          "count_individuos": 1
        },
        {
          "id": 12,
          "nombre_comun": "Limonero",
          "nombre_cientifico": "Citrus x aurantifolia",
          "count_individuos": 1
        },
        {
          "id": 5,
          "nombre_comun": "Pino de Cook",
          "nombre_cientifico": "Araucaria columnaris",
          "count_individuos": 1
        },
        {
          "id": 6,
          "nombre_comun": "Pata de elefante",
          "nombre_cientifico": "Beucarnea gracilis",
          "count_individuos": 1
        },
        {
          "id": 74,
          "nombre_comun": "Encino colorado",
          "nombre_cientifico": "Quercus x dysophylla",
          "count_individuos": 1
        },
        {
          "id": 44,
          "nombre_comun": "Siempreverde",
          "nombre_cientifico": "Myoporum tenuifolium",
          "count_individuos": 2
        },
        {
          "id": 37,
          "nombre_comun": "Engelm",
          "nombre_cientifico": "Juniperus monosperma",
          "count_individuos": 2
        },
        {
          "id": 49,
          "nombre_comun": "Palmera enana",
          "nombre_cientifico": "Phoenix roebelenii",
          "count_individuos": 2
        },
        {
          "id": 9,
          "nombre_comun": "Cedro del Himalaya",
          "nombre_cientifico": "Cedrus deodara",
          "count_individuos": 2
        },
        {
          "id": 10,
          "nombre_comun": "Ciprés de Lawson",
          "nombre_cientifico": "Chamaecyparis lawsoniana",
          "count_individuos": 2
        },
        {
          "id": 11,
          "nombre_comun": "Mandarino",
          "nombre_cientifico": "Citrus reticulata",
          "count_individuos": 2
        },
        {
          "id": 23,
          "nombre_comun": "Flor celeste",
          "nombre_cientifico": "Duranta erecta",
          "count_individuos": 2
        },
        {
          "id": 66,
          "nombre_comun": "Albaricoque",
          "nombre_cientifico": "Prunus armeniaca",
          "count_individuos": 2
        },
        {
          "id": 70,
          "nombre_comun": "Guayabo",
          "nombre_cientifico": "Psidium guajaba",
          "count_individuos": 2
        },
        {
          "id": 81,
          "nombre_comun": "Duranta limón verde",
          "nombre_cientifico": "Diuranta erecta var. Limon",
          "count_individuos": 3
        },
        {
          "id": 57,
          "nombre_comun": "Ocote",
          "nombre_cientifico": "Pinus montezumae",
          "count_individuos": 3
        },
        {
          "id": 33,
          "nombre_comun": "Acacia de tres espinas",
          "nombre_cientifico": "Gleditsia triacanthos",
          "count_individuos": 3
        },
        {
          "id": 16,
          "nombre_comun": "Tejocotera",
          "nombre_cientifico": "Crataegus mexicana",
          "count_individuos": 3
        },
        {
          "id": 50,
          "nombre_comun": "Pino cahuite",
          "nombre_cientifico": "Pinus ayacahuite",
          "count_individuos": 4
        },
        {
          "id": 62,
          "nombre_comun": "Pino de California",
          "nombre_cientifico": "Pinus radiata",
          "count_individuos": 4
        },
        {
          "id": 42,
          "nombre_comun": "Magnolio",
          "nombre_cientifico": "Magnolia grandiflora",
          "count_individuos": 4
        },
        {
          "id": 40,
          "nombre_comun": "Árbol del ámbar",
          "nombre_cientifico": "Liquidambar styraciflua",
          "count_individuos": 4
        },
        {
          "id": 13,
          "nombre_comun": "Limonero amarillo",
          "nombre_cientifico": "Citrus x limon",
          "count_individuos": 4
        },
        {
          "id": 36,
          "nombre_comun": "Nogal europeo",
          "nombre_cientifico": "Juglans regia",
          "count_individuos": 4
        },
        {
          "id": 28,
          "nombre_comun": "Caoba de los pantanos",
          "nombre_cientifico": "Eucalyptus robusta",
          "count_individuos": 5
        },
        {
          "id": 7,
          "nombre_comun": "Árbol del cepillo",
          "nombre_cientifico": "Callistemon citrinus",
          "count_individuos": 5
        },
        {
          "id": 60,
          "nombre_comun": "Pino piñonero",
          "nombre_cientifico": "Pinus pinceana",
          "count_individuos": 5
        },
        {
          "id": 63,
          "nombre_comun": "Ocote blanco",
          "nombre_cientifico": "Pinus rudis",
          "count_individuos": 6
        },
        {
          "id": 39,
          "nombre_comun": "Aligustre arbóreo",
          "nombre_cientifico": "Ligustrum lucidum",
          "count_individuos": 6
        },
        {
          "id": 29,
          "nombre_comun": "Ficus",
          "nombre_cientifico": "Ficus benjamina",
          "count_individuos": 6
        },
        {
          "id": 27,
          "nombre_comun": "Eucalipto blanco",
          "nombre_cientifico": "Eucalyptus globulus",
          "count_individuos": 7
        },
        {
          "id": 61,
          "nombre_comun": "Pino Lacio",
          "nombre_cientifico": "Pinus pseudostrobus",
          "count_individuos": 7
        },
        {
          "id": 2,
          "nombre_comun": "Acacia plateada",
          "nombre_cientifico": "Acacia retinodes",
          "count_individuos": 7
        },
        {
          "id": 43,
          "nombre_comun": "Manzano",
          "nombre_cientifico": "Malus domestica",
          "count_individuos": 7
        },
        {
          "id": 77,
          "nombre_comun": "Ahuehuete",
          "nombre_cientifico": "Taxodium mucronatum",
          "count_individuos": 8
        },
        {
          "id": 46,
          "nombre_comun": "Aguacate",
          "nombre_cientifico": "Persea americana",
          "count_individuos": 8
        },
        {
          "id": 67,
          "nombre_comun": "Ciruelo europeo",
          "nombre_cientifico": "Prunus domestica",
          "count_individuos": 9
        },
        {
          "id": 24,
          "nombre_comun": "Níspero Japones",
          "nombre_cientifico": "Eriobotrya japonica",
          "count_individuos": 9
        },
        {
          "id": 71,
          "nombre_comun": "Granado",
          "nombre_cientifico": "Punica granatum",
          "count_individuos": 9
        },
        {
          "id": 18,
          "nombre_comun": "Ciprés de Arizona",
          "nombre_cientifico": "Cupressus arizonica",
          "count_individuos": 9
        },
        {
          "id": 55,
          "nombre_comun": "Piñón enano",
          "nombre_cientifico": "Pinus johannis",
          "count_individuos": 10
        },
        {
          "id": 69,
          "nombre_comun": "Cerezo criollo",
          "nombre_cientifico": "Prunus serotina",
          "count_individuos": 10
        },
        {
          "id": 58,
          "nombre_comun": "Pino de Apulco",
          "nombre_cientifico": "Pinus oaxacana",
          "count_individuos": 11
        },
        {
          "id": 68,
          "nombre_comun": "Melocotonero",
          "nombre_cientifico": "Prunus persica",
          "count_individuos": 13
        },
        {
          "id": 51,
          "nombre_comun": "Pino piñonero",
          "nombre_cientifico": "Pinus cembroides",
          "count_individuos": 13
        },
        {
          "id": 64,
          "nombre_comun": "Álamo blanco",
          "nombre_cientifico": "Populus alba",
          "count_individuos": 14
        },
        {
          "id": 59,
          "nombre_comun": "Pino",
          "nombre_cientifico": "Pinus patula",
          "count_individuos": 14
        },
        {
          "id": 75,
          "nombre_comun": "Sauce llorón",
          "nombre_cientifico": "Salix babylonica",
          "count_individuos": 23
        },
        {
          "id": 56,
          "nombre_comun": "Piñón de Martínez",
          "nombre_cientifico": "Pinus maximartinezii",
          "count_individuos": 24
        },
        {
          "id": 48,
          "nombre_comun": "Palmera Canaria",
          "nombre_cientifico": "Phoenix canariensis",
          "count_individuos": 25
        },
        {
          "id": 19,
          "nombre_comun": "Cedro blanco",
          "nombre_cientifico": "Cupressus lusitanica",
          "count_individuos": 29
        },
        {
          "id": 8,
          "nombre_comun": "Pino Australiano",
          "nombre_cientifico": "Casuarina equisetifolia",
          "count_individuos": 32
        },
        {
          "id": 31,
          "nombre_comun": "Fresno silvestre",
          "nombre_cientifico": "Fraxinus uhdei",
          "count_individuos": 32
        },
        {
          "id": 53,
          "nombre_comun": "Palo prieto",
          "nombre_cientifico": "Pinus greggii",
          "count_individuos": 35
        },
        {
          "id": 72,
          "nombre_comun": "Peral silvestre",
          "nombre_cientifico": "Pyrus pyraster",
          "count_individuos": 40
        },
        {
          "id": 20,
          "nombre_comun": "Ciprés Monterrey",
          "nombre_cientifico": "Cupressus macrocarpa",
          "count_individuos": 50
        },
        {
          "id": 52,
          "nombre_comun": "Pino blanco de México",
          "nombre_cientifico": "Pinus devoniana",
          "count_individuos": 52
        },
        {
          "id": 82,
          "nombre_comun": "Tuya oriental",
          "nombre_cientifico": "Thuja orientalis",
          "count_individuos": 53
        },
        {
          "id": 79,
          "nombre_comun": "Palmera mexicana",
          "nombre_cientifico": "Washingtonia robusta",
          "count_individuos": 80
        },
        {
          "id": 38,
          "nombre_comun": "Aligustre de Japón",
          "nombre_cientifico": "Ligustrum japonicum",
          "count_individuos": 87
        },
        {
          "id": 76,
          "nombre_comun": "Pirul",
          "nombre_cientifico": "Schinus molle",
          "count_individuos": 88
        },
        {
          "id": 80,
          "nombre_comun": "Yucca pata de elefante",
          "nombre_cientifico": "Yucca elephantipes",
          "count_individuos": 99
        },
        {
          "id": 21,
          "nombre_comun": "Ciprés común",
          "nombre_cientifico": "Cupressus sempervirens",
          "count_individuos": 1150
        },
        {
          "id": 999,
          "nombre_comun": "Todas",
          "nombre_cientifico": "Todas",
          "count_individuos": 2172
        }
      ];

    especie_id = 75;

    catalogoIndividuos = [];

    constructor(
        private api_serv: APIService,
        private http: HttpClient,
        private fb: FormBuilder,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private sanitizer: DomSanitizer,
        private sesion_serv: SesionService,
        private _location: Location,
    )
    {

      this.crearForm();
      this.crearForm2();

      var fecha = new Date();
      //var fecha = Date.now();
      //this.selectedDay = fecha.getDate();
      this.selectedMonth = fecha.getMonth() + 1;
      this.selectedYear = fecha.getFullYear();

      this.years.push(this.selectedYear);
      for (var i = 1; i < 3; i++) {
        this.years.push(this.selectedYear - i);
      }

      this.user_rol  =  this.sesion_serv.getUserRol();

    }

    ngOnInit(){

      // Bloquear el comportamiento predeterminado del botón de retroceso
      // history.pushState(null, null, location.href);
      // window.onpopstate = function(event) {
      //   history.go(1);
      // };

        

        this.tableData3 = {
            headerRow: [ 'Especie', 'DN (cm)',  'AL (m)' ],
            dataRows: [
                
            ]
        };

        this.tableData33 = {
            headerRow: [ 'Especie', 'DN (cm)',  'AL (m)' ],
            dataRows: [
                
            ]
        };


        this.tableDataEnCurso = {
            headerRow: [ '#', 'Individuo', 'Especie', 'Tto.', 'Actions' ],
            dataRows: [
                
            ]
        };


        this.tableDataDanios = {
            headerRow: [ '#', 'Nivel', 'Individuo', 'Especie', 'Tipo', 'Actions' ],
            dataRows: [
                
            ]
        };

        // this.getTtosEnCurso();
        // this.getDaniosMes();

        // if(this.user_rol == 2){
        //   this.getTratamientos();
        // }

        this.tableData4 = {
              headerRow: [ '', ''],
              dataRows: [
              ]
          };

        //finalizar
        this.tableData5 = {
              headerRow: [ '', ''],
              dataRows: [
              ]
          };

        //tratamientos asociados a danios
        this.tableData6 = {
            headerRow: [ '#', 'Tto.',  'Status' ],
            dataRows: [
                
            ]
        };
    }

    ngOnDestroy() {
      // acciones de destrucción
      this.closeModal('#myModalImg');
      this.closeModal('#myModalOperadores');
    }

    ngAfterViewInit(){

      if(this.user_rol == 2){
        this.getEstadisticasOperador();
      }else{
        //this.getMarcadores(75);
        this.getEstadisticasGenerales();
      }

    }

    initTable(){
    //ngAfterViewInit(){

        $('#datatable-en-curso-home').DataTable({
            "pagingType": "full_numbers",
            "lengthMenu": [[5, 10, 25, 50, -1], [5, 10, 25, 50, "All"]],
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

    /* ---- Auto resize chart ---- */
    // resizeChart(width: any): void {
    //   this.view2 = [width, 300]
    // }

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

      this.logout();
      // if(localStorage.getItem('ruta_login') && localStorage.getItem('ruta_login') == '1'){
      //   this.logout();
      // }else{
      //   this._location.back();
      // }

    }

    logout() {
        
        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea cerrar sesión`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                this.sesion_serv.resetSesion();
                this.router.navigateByUrl('/pages/login');  

            }

        });
    }

    onKeyUp(event: KeyboardEvent) {
      if (event.keyCode === 13) {
        // Tu código para el evento
        if(this.termino_busqueda != '' && this.termino_busqueda != null){
          this.catalogoIndividuos = [];
          this.getIndividuo(this.termino_busqueda);
        }
      }else{

        if(this.termino_busqueda != '' && this.termino_busqueda != null){

          //solo numeros
          if(/^\d+$/.test(this.termino_busqueda)){
            this.filtrarIndividuos();
          }
          //a partir de 3 letras
          else if(this.termino_busqueda.length >= 3){
            this.filtrarIndividuos();
          }

        }else{
          this.catalogoIndividuos = [];
        }
        
      }
    }

    buscarIndividuo() {
      if(this.termino_busqueda != '' && this.termino_busqueda != null){
        this.catalogoIndividuos = [];
        this.getIndividuo(this.termino_busqueda);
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
      this.termino_busqueda = '';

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

            that.centrarMap(that.individuo.lat,that.individuo.lng);

            if(flag_alert){
              that.getMarcadorIndividuo(termino_busqueda);
            }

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

    detallesIndividuo33(){
      this.router.navigateByUrl('/pages-simples/individual-profile/'+this.individuo33.id);
    }

    filtrarIndividuos(){

      this.catalogoIndividuos = [];
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`mapa/cat_individuos?termino=${this.termino_busqueda}`)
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
      this.termino_busqueda = '';
      this.getIndividuo(individuo_id);
    }

    ChangeValueFiltroEspecie(especie_id){

      //console.log(especie_id);
      this.catalogoIndividuos = [];
      this.tableData3.dataRows = [];
      this.individuo = {
        id : null,
        numero : null,
        lat : null,
        lng : null
      };
      this.termino_busqueda = '';
      this.getMarcadoresEspecie(especie_id);

    }

    getMarcadores(especie_id){

      this.loading_map = true;

      this.colorScheme2 = {
        domain: ['#4F6D4F', '#00b338', '#f9d600', '#fb0c06', '#000000']
      };

      this.single2 = [
        {
          "name": "Sin Tto.",
          "value": 0
        },
        {
          "name": "1.er Tercio",
          "value": 0
        },
        {
          "name": "2.do Tercio",
          "value": 0
        },
        {
          "name": "3.er Tercio",
          "value": 0
        },
        {
          "name": "Vencidos",
          "value": 0
        }
      ];

      // if(flag_alert){
      //   Swal.fire({
      //     title: 'Espere',
      //     text: 'Cargando...',
      //     icon: 'info',
      //     allowOutsideClick: false
      //   });
      //   Swal.showLoading();
      // }
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`mapa/get/marcadores/${especie_id}`)
      //this.api_serv.getQuery(`pruebas/individuos/get/marcadores`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.loading_map = false;

          setTimeout(()=>{
          
            that.single2 = [
              {
                "name": "Sin Tto.",
                "value": data.count1
              },
              {
                "name": "1.er Tercio",
                "value": data.count2
              },
              {
                "name": "2.do Tercio",
                "value": data.count3
              },
              {
                "name": "3.er Tercio",
                "value": data.count4
              },
              {
                "name": "Vencidos",
                "value": data.count5
              }
            ];

            that.initMap(data.coleccion); 

          },150);

          

          // if(flag_alert){
          //   Swal.close ();
          // }

          // if(that.user_rol != 2){
          //   that.getEstadisticasGenerales();
          // }

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    getMarcadoresEspecie(especie_id){

      this.loading_map = true;

      this.colorScheme2 = {
        domain: ['#4F6D4F', '#00b338', '#f9d600', '#fb0c06', '#000000']
      };

      this.single2 = [
        {
          "name": "Sin Tto.",
          "value": 0
        },
        {
          "name": "1.er Tercio",
          "value": 0
        },
        {
          "name": "2.do Tercio",
          "value": 0
        },
        {
          "name": "3.er Tercio",
          "value": 0
        },
        {
          "name": "Vencidos",
          "value": 0
        }
      ];

      var datos = {};

      var that = this;

      this.api_serv.getQuery(`mapa/get/marcadores/${especie_id}`)
      .subscribe({
        next(data : any) {
          console.log(data);
          
            that.single2 = [
              {
                "name": "Sin Tto.",
                "value": data.count1
              },
              {
                "name": "1.er Tercio",
                "value": data.count2
              },
              {
                "name": "2.do Tercio",
                "value": data.count3
              },
              {
                "name": "3.er Tercio",
                "value": data.count4
              },
              {
                "name": "Vencidos",
                "value": data.count5
              }
            ];

            that.updateMap(data.coleccion); 

        },
        error(msg) {
          console.log(msg);
          //that.tratarError(msg);

        }
      });

    }

    getMarcadorIndividuo(individuo_id){

      this.loading_map = true;

      this.colorScheme2 = {
        domain: ['#4F6D4F', '#00b338', '#f9d600', '#fb0c06', '#000000']
      };

      this.single2 = [
        {
          "name": "Sin Tto.",
          "value": 0
        },
        {
          "name": "1.er Tercio",
          "value": 0
        },
        {
          "name": "2.do Tercio",
          "value": 0
        },
        {
          "name": "3.er Tercio",
          "value": 0
        },
        {
          "name": "Vencidos",
          "value": 0
        }
      ];

      var datos = {};

      var that = this;

      this.api_serv.getQuery(`mapa/get/marcador/individuo/${individuo_id}`)
      .subscribe({
        next(data : any) {
          console.log(data);
          
            that.single2 = [
              {
                "name": "Sin Tto.",
                "value": data.count1
              },
              {
                "name": "1.er Tercio",
                "value": data.count2
              },
              {
                "name": "2.do Tercio",
                "value": data.count3
              },
              {
                "name": "3.er Tercio",
                "value": data.count4
              },
              {
                "name": "Vencidos",
                "value": data.count5
              }
            ];

            that.updateMap(data.coleccion); 

        },
        error(msg) {
          console.log(msg);
          //that.tratarError(msg);

        }
      });

    }

    initMap(marcadores){
      this.map = new Map('map').setView([19.5294978,-98.8531902], 13);
      //const map = new Map('map').setView([marcadores[0].lat,marcadores[0].lng], 13);

      tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(this.map);

      // tileLayer('https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.jpg', {
      //   minZoom: 0,
      //   maxZoom: 20,
      //   attribution: '&copy; CNES, Distribution Airbus DS, © Airbus DS, © PlanetObserver (Contains Copernicus Data) | &copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      //   //ext: 'jpg'
      // }).addTo(this.map);


      // tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      //   attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
      // }).addTo(this.map);

      // const markerItem = marker([19.5294978,-98.8531902]).addTo(map)
      //     .bindPopup("<b>Hello world!</b><br>I am a popup.")
      //     /*.openPopup()*/;

      // var greenIcon = icon({
      //     //iconUrl: '../../assets/img/marcadores/parque.png',
      //     iconUrl: 'https://apitree.internow.com.mx/images_uploads/pins/pin_base.png',
      //     shadowUrl: null,

      //     iconSize:     [38, 38], // size of the icon
      //     shadowSize:   [50, 64], // size of the shadow
      //     iconAnchor:   [22, 37], // point of the icon which will correspond to marker's location
      //     shadowAnchor: [4, 62],  // the same for the shadow
      //     popupAnchor:  [-3, -38] // point from which the popup should open relative to the iconAnchor
      // });


      // for (var i = 0; i < marcadores.length; ++i) {
      //     marker([marcadores[i].lat,marcadores[i].lng], {icon: greenIcon}).addTo(this.map)
      //     .bindPopup(`<b>Individuo${marcadores[i].numero}</b>`);
      // }

      marcadores.map((point) => {

        var markerIcon = icon({
            iconUrl: 'https://apitree.internow.com.mx/images_uploads/pins/pin'+point.pin+'.png',
            shadowUrl: null,

            iconSize:     [38, 38], // size of the icon
            shadowSize:   [50, 64], // size of the shadow
            iconAnchor:   [22, 37], // point of the icon which will correspond to marker's location
            shadowAnchor: [4, 62],  // the same for the shadow
            popupAnchor:  [-3, -38] // point from which the popup should open relative to the iconAnchor
        });

        const markerItem = marker([point.lat,point.lng], {icon: markerIcon}).addTo(this.map)
          .bindPopup(`<b>Individuo ${point.id}</b>`);

        markerItem.on("click", () => {
          //console.log(`Click en el Individuo ${point.id}`);
          this.centrarMap(point.lat,point.lng);
          this.getIndividuo(point.id, false);
        });
      });

      this.map.fitBounds([
        ...marcadores.map( point => [point.lat,point.lng] as [number,number] )
      ]);

    }

    updateMap(marcadores){

      // Recorre todos los marcadores del mapa y los elimina uno por uno
      this.map.eachLayer((layer) => {
        if (layer instanceof L.Marker) {
          this.map.removeLayer(layer);
        }
      });

      if(marcadores.length == 0){
        Swal.fire({
          title: 'Info',
          text: 'No existen individuos de esta especie',
          icon: 'info'
        });
      }else{

        marcadores.map((point) => {

          var markerIcon = icon({
              iconUrl: 'https://apitree.internow.com.mx/images_uploads/pins/pin'+point.pin+'.png',
              shadowUrl: null,

              iconSize:     [38, 38], // size of the icon
              shadowSize:   [50, 64], // size of the shadow
              iconAnchor:   [22, 37], // point of the icon which will correspond to marker's location
              shadowAnchor: [4, 62],  // the same for the shadow
              popupAnchor:  [-3, -38] // point from which the popup should open relative to the iconAnchor
          });

          const markerItem = marker([point.lat,point.lng], {icon: markerIcon}).addTo(this.map)
            .bindPopup(`<b>Individuo ${point.id}</b>`);

          markerItem.on("click", () => {
            //console.log(`Click en el Individuo ${point.id}`);
            this.centrarMap(point.lat,point.lng);
            this.getIndividuo(point.id, false);
          });
        });

        this.map.fitBounds([
          ...marcadores.map( point => [point.lat,point.lng] as [number,number] )
        ]);

      }

      this.loading_map = false;

    }

    centrarMap(lat,lng){

      this.map.fitBounds([[lat,lng]]);

    }

    getTtosEnCurso(){

      this.tableDataEnCurso = {
          headerRow: [ '#', 'Individuo', 'Especie', 'Tto.', 'Actions' ],
          dataRows: [
              
          ]
      };

      // Swal.fire({
      //   title: 'Espere',
      //   text: 'Cargando',
      //   icon: 'info',
      //   allowOutsideClick: false
      // });
      // Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`tratamientos/status/en_curso`)
      .subscribe({
        next(data : any) {
          console.log(data);

          //Swal.close ();

          that.tableDataEnCurso = {
            headerRow: [ '#', 'Individuo', 'Especie', 'Tto.', 'Actions' ],
            dataRows: data.coleccion
          };

          setTimeout(()=>{

            that.initTable();

          },200);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    getDaniosMes(){

      const mes = this.selectedMonth;
      const anio = this.selectedYear;

      this.tableDataDanios = {
          headerRow: [ '#', 'Nivel', 'Individuo', 'Especie', 'Tipo', 'Actions' ],
          dataRows: [
              
          ]
      };

      // Swal.fire({
      //   title: 'Espere',
      //   text: 'Cargando',
      //   icon: 'info',
      //   allowOutsideClick: false
      // });
      // Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`danios?mes=${ mes }&anio=${ anio }`)
      .subscribe({
        next(data : any) {
          console.log(data);

          //Swal.close ();

          that.tableDataDanios = {
              headerRow: [ '#', 'Nivel', 'Individuo', 'Especie', 'Tipo', 'Actions' ],
              dataRows: data.coleccion
          };

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    getEstadisticasOperador(){

      const mes = this.selectedMonth;
      const anio = this.selectedYear;

      this.colorScheme1 = {
        domain: ['#133731', '#215749', '#377276', '#55a3a0']
      };

      this.single1 = [];

      this.tableDataEnCurso = {
          headerRow: [ '#', 'Individuo', 'Especie', 'Tto.', 'Actions' ],
          dataRows: [
              
          ]
      };

      this.tableDataDanios = {
          headerRow: [ '#', 'Nivel', 'Individuo', 'Especie', 'Tipo', 'Actions' ],
          dataRows: [
              
          ]
      };

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`dashboard/operador/${ this.sesion_serv.getUserId() }?mes=${ mes }&anio=${ anio }`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.single1 = [
            {
              "name": "Individuos",
              "value": data.count1
            },
            {
              "name": "Ttos. Asignados",
              "value": data.count2
            },
            {
              "name": "Ttos. Sugeridos",
              "value": data.count3
            },
            {
              "name": "Daños Reportados",
              "value": data.count4
            }
          ];          

          that.tableDataEnCurso = {
            headerRow: [ '#', 'Individuo', 'Especie', 'Tto.', 'Actions' ],
            dataRows: data.coleccion1
          };

          that.tableDataDanios = {
              headerRow: [ '#', 'Nivel', 'Individuo', 'Especie', 'Tipo', 'Actions' ],
              dataRows: data.coleccion2
          };

          Swal.close ();

          that.getMarcadores(75);

          setTimeout(()=>{

            that.initTable();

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

    getEstadisticasGenerales(){

      const mes = this.selectedMonth;
      const anio = this.selectedYear;

      this.colorScheme1 = {
        domain: ['#133731', '#215749', '#377276', '#55a3a0']
      };

      this.single1 = [];

      this.tableDataEnCurso = {
          headerRow: [ '#', 'Individuo', 'Especie', 'Tto.', 'Actions' ],
          dataRows: [
              
          ]
      };

      this.tableDataDanios = {
          headerRow: [ '#', 'Nivel', 'Individuo', 'Especie', 'Tipo', 'Actions'],
          dataRows: [
              
          ]
      };

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`dashboard/generales?mes=${ mes }&anio=${ anio }`)
      .subscribe({
        next(data : any) {
          console.log(data);

          that.single1 = [
            {
              "name": "Individuos",
              "value": data.count1
            },
            {
              "name": "Ttos. Curso",
              "value": data.count2
            },
            {
              "name": "Ttos. Finalizados",
              "value": data.count3
            },
            {
              "name": "Daños Reportados",
              "value": data.count4
            }
          ];

          that.tableDataEnCurso = {
            headerRow: [ '#', 'Individuo', 'Especie', 'Tto.', 'Actions' ],
            dataRows: data.coleccion1
          };

          that.tableDataDanios = {
              headerRow: [ '#', 'Nivel', 'Individuo', 'Especie', 'Tipo', 'Actions' ],
              dataRows: data.coleccion2
          };

          setTimeout(()=>{

            that.initTable();

          },200);

          Swal.close ();

          that.getMarcadores(75);

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    showInfo(index){
      Swal.fire({
        //title: 'Info',
        text: this.infos[index],
        icon: 'info'
      });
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

  aEditar(item, index: number): void {
      this.crearForm();

      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      //this.flag_vista = 2;
      this.getTratamiento();

      if(this.tratamientos.length == 0){
        this.getTratamientos();
      }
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
      fecha_inicio  : ['', [ Validators.required ]  ],
      fecha_fin  : ['', [ Validators.required ]  ],

      rechazo_obs  : [''],
      flag_rechazo  : [''],


    }); 

    this.myForm.controls['cat_tratamiento_id'].disable();
    this.myForm.controls['motivo'].disable();
    this.myForm.controls['objetivo'].disable();
    this.myForm.controls['observaciones'].disable();
    this.myForm.controls['duracion'].disable();
    this.myForm.controls['fecha_inicio'].disable();
    this.myForm.controls['fecha_fin'].disable();
    this.myForm.controls['rechazo_obs'].disable();

  }

  cargarDataMyForm(){

        this.myForm.patchValue({individuo_id : ''});
        this.myForm.patchValue({individuo_num : ''});
        this.myForm.patchValue({cat_tratamiento_id : ''});
        this.myForm.patchValue({motivo : ''});
        this.myForm.patchValue({objetivo : ''});
        this.myForm.patchValue({observaciones : ''});
        this.myForm.patchValue({duracion : ''});
        this.myForm.patchValue({fecha_inicio : ''});
        this.myForm.patchValue({fecha_fin : ''});
        this.myForm.patchValue({rechazo_obs : ''});
        this.myForm.patchValue({flag_rechazo : ''});

        this.tableData33.dataRows = [];
        this.individuo33 = {
          id : null,
          numero : null,
          lat : null,
          lng : null
        };

        this.tableData4.dataRows = [];

        this.tableData5.dataRows = [];
        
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

  guardar(): void {
      console.log( this.myForm );

      if (this.myForm.invalid || this.tableData5.dataRows.length == 0) {

        if(this.tableData5.dataRows.length == 0){
          Swal.fire({
            title: 'Warning',
            text: 'Para finalizar debes adjuntar de una a cinco imágenes como evidencia de la aplicación del tratamiento.',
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

        this.finalizar();
        
      }
  }

  getTratamiento(){

      this.tableData33.dataRows = [];
      this.individuo33 = {
        id : null,
        numero : null,
        lat : null,
        lng : null
      };

      this.tableData4.dataRows = [];

      this.tableData5.dataRows = [];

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
            that.myForm.patchValue({fecha_inicio : obj.fecha_inicio});
            that.myForm.patchValue({fecha_fin : obj.fecha_fin});
            that.myForm.patchValue({rechazo_obs : obj.rechazo_obs});
            that.myForm.patchValue({flag_rechazo : obj.flag_rechazo});

            that.tableData33.dataRows.push(obj.individuo);
            that.individuo33 = {
              id : obj.individuo.id,
              numero : obj.individuo.numero,
              lat : null,
              lng : null
            };

            that.tableData4.dataRows = obj.justificaciones;

            that.tableData5.dataRows = obj.evidencias;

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

  cargarImagenFin(){
    this.fileInputImagenFin.nativeElement.click();
  }

  capturarFileFin(event): any {
    if(this.tableData5.dataRows.length == 5){
      Swal.fire({
        title: 'Info',
        text: 'Límite de imágenes alcanzado.',
        icon: 'info'
      });  
    }else{
      this.archivosFin = [];
      const archivoCapturado = event.target.files[0]
      this.extraerBase64(archivoCapturado).then((imagen: any) => {
        this.previsualizacionFin = imagen.base;
        //console.log(imagen);

      })
      this.archivosFin.push(archivoCapturado)
      // 
      // console.log(event.target.files);

      setTimeout(()=>{
        this.subirArchivoFin();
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
  subirArchivoFin(): any {
    try {
      const formularioDeDatos = new FormData();
      /* this.archivos.forEach(archivo => {
        formularioDeDatos.append('files', archivo)
      }) */

      if (this.archivosFin.length > 0) {
        formularioDeDatos.append('archivo', this.archivosFin[0]); 

        Swal.fire({
          title: 'Espere',
          text: 'Subiendo archivo...',
          icon: 'info',
          allowOutsideClick: false
        });
        Swal.showLoading();

        var that = this;
      
        this.api_serv.postQueryUpload('tratamientos/link_evidencia', formularioDeDatos)
        .subscribe({
          next(data : any) {
            console.log(data);

            that.tableData5.dataRows.push({
              url : data.archivo
            });

            Swal.fire({
              title: 'Info',
              text: data.message,
              icon: 'info',
            });

            that.fileInputImagenFin.nativeElement.value = '';
            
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

  aEliminarImgFin(item, index: number): void {

        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar la imagen`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                this.tableData5.dataRows.splice(index, 1);

            }

        });
                
  }

  verImgFin (item, index: number){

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

  finalizar(){

      Swal.fire({
        title: '¿Está seguro?',
        text: `Está seguro que desea finalizar el tratamiento`,
        icon: 'question',
        showConfirmButton: true,
        showCancelButton: true
      }).then( resp => {

          if ( resp.value ) {

              //Contador
              let value_aux = this.single1[1].value - 1;
              let single1_aux = this.single1;
              this.single1 = [];
 
              var datos= {

                user_id  : this.sesion_serv.getUserId(),
                evidencias : JSON.stringify(this.tableData5.dataRows)

              };

              Swal.fire({
                title: 'Espere',
                text: 'Ejecutando...',
                icon: 'info',
                allowOutsideClick: false
              });
              Swal.showLoading();

              var that = this;

              this.api_serv.postQuery(`tratamientos/finalizar/${ this.selectObj.id }`, datos)
              .subscribe({
                next(data : any) {
                  console.log(data);

                  Swal.fire({
                    title: 'Info',
                    text: data.message,
                    icon: 'info',
                  });

                  //that.listado.splice(that.selectObjIndex, 1);
                  for (var i = 0; i < that.tableDataEnCurso.dataRows.length; ++i) {
                    if(that.tableDataEnCurso.dataRows[i].id == that.selectObj.id){
                      that.tableDataEnCurso.dataRows.splice(i, 1);
                    }
                  }

                  that.single1 = [
                    {
                      "name": single1_aux[0].name,              
                      "value": single1_aux[0].value
                    },
                    {
                      "name": single1_aux[1].name,
                      "value": value_aux
                    },
                    {
                      "name": single1_aux[2].name,
                      "value": single1_aux[2].value
                    },
                    {
                      "name": single1_aux[3].name,
                      "value": single1_aux[3].value
                    }
                  ]; 

                  that.atras();

                },
                error(msg) {
                  console.log(msg);
                  //console.log(msg.error.error);
                  that.tratarError(msg);

                  that.single1 = [
                    {
                      "name": single1_aux[0].name,              
                      "value": single1_aux[0].value
                    },
                    {
                      "name": single1_aux[1].name,
                      "value": single1_aux[1].value
                    },
                    {
                      "name": single1_aux[2].name,
                      "value": single1_aux[2].value
                    },
                    {
                      "name": single1_aux[3].name,
                      "value": single1_aux[3].value
                    }
                  ]; 

                }
              });

          }

      });
              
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


  /*---Logica de danios---*/

  aEditar2(item, index: number): void {
      this.crearForm2();

      //this.selectObj = Object.assign({},obj);
      this.selectObj = JSON.parse(JSON.stringify(item));
      this.selectObjIndex = index;

      this.getDanioItems(this.selectObj.item_danio.cat_danio_id)
      //this.flag_vista = 2;
      this.getDanio();

      if(this.danios.length == 0){
        this.getDanios();
      }
  }

  crearForm2() {

    this.myForm2 = this.fb.group({

      //user_emisor_id  : ['', [ Validators.required ]  ],

      individuo_id  : ['', [ Validators.required ]  ],
      individuo_num  : ['', [ Validators.required ]  ],

      cat_danio_id  : ['', [ Validators.required ]  ],
      cat_danio_tipo_id  : ['', [ Validators.required ]  ],
      motivo  : ['', [ Validators.required, Validators.maxLength(3000) ]  ],       
      //objetivo  : ['', [ Validators.required, Validators.maxLength(3000) ]  ],
      observaciones  : ['', [ Validators.maxLength(3000) ]  ], 
      nivel  : ['', [ Validators.required ]  ],
      fecha  : ['', [ Validators.required ]  ],
      user  : ['', [ Validators.required ]  ],


    }); 

    this.myForm2.controls['cat_danio_id'].disable();
    this.myForm2.controls['cat_danio_tipo_id'].disable();
    this.myForm2.controls['motivo'].disable();
    //this.myForm2.controls['objetivo'].disable();
    this.myForm2.controls['observaciones'].disable();
    //this.myForm2.controls['nivel'].disable();
    this.myForm2.controls['fecha'].disable();
    this.myForm2.controls['user'].disable();

  }

  cargarDataMyForm2(){

        this.myForm2.patchValue({individuo_id : ''});
        this.myForm2.patchValue({individuo_num : ''});
        this.myForm2.patchValue({cat_danio_id : ''});
        this.myForm2.patchValue({cat_danio_tipo_id : ''});
        this.myForm2.patchValue({motivo : ''});
        //this.myForm2.patchValue({objetivo : ''});
        this.myForm2.patchValue({observaciones : ''});
        this.myForm2.patchValue({nivel : ''});
        this.myForm2.patchValue({fecha : ''});
        this.myForm2.patchValue({user : ''});

        this.tableData33.dataRows = [];
        this.individuo33 = {
          id : null,
          numero : null,
          lat : null,
          lng : null
        };

        this.tableData4.dataRows = [];

        this.tableData5.dataRows = [];
        
        Object.values( this.myForm2.controls ).forEach( control => {
            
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
    //this.myForm.patchValue({cat_danio_tipo_id : ''});

    // Swal.fire({
    //   title: 'Espere',
    //   text: 'Buscando...',
    //   icon: 'info',
    //   allowOutsideClick: false
    // });
    // Swal.showLoading(); 
  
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
        }/*else{
          Swal.close ();
        }*/

      },
      error(msg) {
        console.log(msg);

        that.tratarError(msg);

      }
    });

  }

  getDanio(){

      this.tableData33.dataRows = [];
      this.individuo33 = {
        id : null,
        numero : null,
        lat : null,
        lng : null
      };

      this.tableData4.dataRows = [];

      this.tableData5.dataRows = [];

      this.tableData6.dataRows = [];

      Swal.fire({
        title: 'Espere',
        text: 'Cargando',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`danios/${this.selectObj.id}`)
      .subscribe({
        next(data : any) {
          console.log(data);

            let obj = data.registro;

            that.myForm2.patchValue({individuo_id : obj.individuo_id});
            that.myForm2.patchValue({individuo_num : obj.individuo.numero});
            that.myForm2.patchValue({cat_danio_id : obj.cat_danio_id});
            that.myForm2.patchValue({cat_danio_tipo_id : obj.cat_danio_tipo_id});
            that.myForm2.patchValue({motivo : obj.motivo});
            //that.myForm2.patchValue({objetivo : obj.objetivo});
            that.myForm2.patchValue({observaciones : obj.observaciones});
            that.myForm2.patchValue({nivel : obj.nivel});
            that.myForm2.patchValue({fecha : obj.fecha});
            that.myForm2.patchValue({user : obj.emisor.nombre});

            that.tableData33.dataRows.push(obj.individuo);
            that.individuo33 = {
              id : obj.individuo.id,
              numero : obj.individuo.numero,
              lat : null,
              lng : null
            };

            that.tableData4.dataRows = obj.justificaciones;

            that.tableData6.dataRows = obj.tratamientos;

            that.flag_vista = 3;
            that.scroll_to('id_scroll');

            Swal.close ();

        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

  }

  sugerirTratmiento(){
      //this.router.navigateByUrl('/tratamientos/sugerir-tratamiento/'+this.individuo.id);

      localStorage.setItem('individuo_id', this.individuo33.id);
      setTimeout(()=>{

          this.router.navigateByUrl('/tratamientos/sugerir-tratamiento');

      },20);
      

  }

}
