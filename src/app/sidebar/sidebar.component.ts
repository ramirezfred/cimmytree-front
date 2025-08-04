import { Component, OnInit, AfterViewInit, AfterViewChecked, AfterContentInit } from '@angular/core';
import { Router } from '@angular/router';

import { APIService } from '../services/API/API.service';
import { HttpClient } from '@angular/common/http';
import { SesionService } from '../services/sesion/sesion.service';

import Swal from 'sweetalert2';

declare var $:any;
//Metadata
export interface RouteInfo {
    path: string;
    title: string;
    type: string;
    icontype: string;
    // icon: string;
    children?: ChildrenItems[];
}

export interface ChildrenItems {
    path: string;
    title: string;
    ab: string;
    type?: string;
}

/*Roles
1=SuperAdmin, 
2=PersonalOperativo, 
3=JefeOperaciones, 
4=JefeGestionForestal, 
5=JefeFinanzas, 
6=Invitado*/

//Menu Items
export const ROUTESRol1: RouteInfo[] = [{
        path: '/dashboard',
        title: 'CIMMYTree',
        type: 'link',
        icontype: 'pe-7s-graph'
    },{
        path: '/individuos',
        title: 'Individuos',
        type: 'link',
        icontype: 'fa fa-tree'
    },{
        path: '/tratamientos',
        title: 'Tratamientos',
        type: 'sub',
        icontype: 'fa fa-stethoscope',
        children: [
            {path: 'sugerir-tratamiento', title: 'Sugerir Tratamiento', ab:'S'},
            {path: 'aprobar-tratamiento', title: 'Aprobar Tratamiento', ab:'A'},
            {path: 'tratamientos-en-curso', title: 'En curso', ab:'C'},
            {path: 'finalizar-forestal', title: 'Aprobar Finalización', ab:'AF'},
            {path: 'tratamientos-finalizados', title: 'Finalizados', ab:'F'}
        ]
    },{
        path: '/danios',
        title: 'Daños',
        type: 'sub',
        icontype: 'fa fa-ambulance',
        children: [
            {path: 'reportar-danio', title: 'Reportar Daño', ab:'R'},
            {path: 'listado-danios', title: 'Lista de Reportes', ab:'L'}
        ]
    },{
        path: '/historial',
        title: 'Historial de Tratamientos',
        type: 'link',
        icontype: 'fa fa-history'
    },{
        path: '/usuarios',
        title: 'Usuarios',
        type: 'sub',
        icontype: 'pe-7s-note2',
        children: [
            {path: 'personal-operativo', title: 'Personal Operativo', ab:'PO'},
            {path: 'jefe-operaciones', title: 'Jefe de Operaciones', ab:'JO'},
            {path: 'jefe-gestion-forestal', title: 'Jefe de Gestión Forestal', ab:'JGF'},
            {path: 'jefe-finanzas', title: 'Jefe de Finanzas', ab:'JF'}
        ]
    },{
        path: '/invitados',
        title: 'Invitados',
        type: 'sub',
        icontype: 'pe-7s-id',
        children: [
            {path: 'usuarios', title: 'Usuarios', ab:'U'},
            {path: 'visitas', title: 'Visitas', ab:'V'},
        ]
    },{
        path: '/config',
        title: 'Configuración',
        type: 'sub',
        icontype: 'pe-7s-tools',
        children: [
            {path: 'evaluacion-fitosanitaria', title: 'Evaluación Fitosanitaria', ab:'EF'},
            {path: 'tipos-tratamientos', title: 'Tipos de Tratamientos', ab:'TT'},
            {path: 'tipos-danios', title: 'Tipos de Daños', ab:'TD'}
        ]
    },{
        path: '/contacto',
        title: 'Contacto',
        type: 'link',
        icontype: 'fa fa-paper-plane-o'
    },{
        path: '/sistema',
        title: 'Sistema',
        type: 'link',
        icontype: 'fa fa-gear'
    }
];

export const ROUTESRol5_3: RouteInfo[] = [{
        path: '/dashboard',
        title: 'CIMMYTree',
        type: 'link',
        icontype: 'pe-7s-graph'
    },{
        path: '/tratamientos',
        title: 'Tratamientos',
        type: 'sub',
        icontype: 'fa fa-stethoscope',
        children: [
            {path: 'sugerir-tratamiento', title: 'Sugerir Tratamiento', ab:'S'},
            {path: 'aprobar-tratamiento', title: 'Aprobar Tratamiento', ab:'A'},
            {path: 'tratamientos-en-curso', title: 'En curso', ab:'C'},
            {path: 'tratamientos-finalizados', title: 'Finalizados', ab:'F'}
        ]
    },{
        path: '/danios',
        title: 'Daños',
        type: 'sub',
        icontype: 'fa fa-ambulance',
        children: [
            {path: 'reportar-danio', title: 'Reportar Daño', ab:'R'},
            {path: 'listado-danios', title: 'Lista de Reportes', ab:'L'}
        ]
    },{
        path: '/historial',
        title: 'Historial de Tratamientos',
        type: 'link',
        icontype: 'fa fa-history'
    },{
        path: '/contacto',
        title: 'Contacto',
        type: 'link',
        icontype: 'fa fa-paper-plane-o'
    }
];

export const ROUTESRol2: RouteInfo[] = [{
        path: '/dashboard',
        title: 'CIMMYTree',
        type: 'link',
        icontype: 'pe-7s-graph'
    },{
        path: '/tratamientos',
        title: 'Tratamientos',
        type: 'sub',
        icontype: 'fa fa-stethoscope',
        children: [
            {path: 'sugerir-tratamiento', title: 'Sugerir Tratamiento', ab:'S'},
            //{path: 'aprobar-tratamiento', title: 'Aprobar Tratamiento', ab:'A'},
            //{path: 'tratamientos-en-curso', title: 'En curso', ab:'C'},
            {path: 'mis-tratamientos-en-curso', title: 'Asignados', ab:'A'},
            {path: 'tratamientos-finalizados', title: 'Finalizados', ab:'F'}
        ]
    },{
        path: '/danios',
        title: 'Daños',
        type: 'sub',
        icontype: 'fa fa-ambulance',
        children: [
            {path: 'reportar-danio', title: 'Reportar Daño', ab:'R'},
            {path: 'listado-danios', title: 'Lista de Reportes', ab:'L'}
        ]
    },{
        path: '/historial',
        title: 'Historial de Tratamientos',
        type: 'link',
        icontype: 'fa fa-history'
    },{
        path: '/contacto',
        title: 'Contacto',
        type: 'link',
        icontype: 'fa fa-paper-plane-o'
    }
];

export const ROUTESRol4: RouteInfo[] = [{
        path: '/dashboard',
        title: 'CIMMYTree',
        type: 'link',
        icontype: 'pe-7s-graph'
    },{
        path: '/tratamientos',
        title: 'Tratamientos',
        type: 'sub',
        icontype: 'fa fa-stethoscope',
        children: [
            {path: 'sugerir-tratamiento', title: 'Sugerir Tratamiento', ab:'S'},
            {path: 'aprobar-tratamiento', title: 'Aprobar Tratamiento', ab:'A'},
            {path: 'tratamientos-en-curso', title: 'En curso', ab:'C'},
            {path: 'finalizar-forestal', title: 'Aprobar Finalización', ab:'AF'},
            {path: 'tratamientos-finalizados', title: 'Finalizados', ab:'F'}
        ]
    },{
        path: '/danios',
        title: 'Daños',
        type: 'sub',
        icontype: 'fa fa-ambulance',
        children: [
            {path: 'reportar-danio', title: 'Reportar Daño', ab:'R'},
            {path: 'listado-danios', title: 'Lista de Reportes', ab:'L'}
        ]
    },{
        path: '/historial',
        title: 'Historial de Tratamientos',
        type: 'link',
        icontype: 'fa fa-history'
    },{
        path: '/contacto',
        title: 'Contacto',
        type: 'link',
        icontype: 'fa fa-paper-plane-o'
    }
];

export const ROUTESRol6: RouteInfo[] = [{
        path: '/dashboard',
        title: 'CIMMYTree',
        type: 'link',
        icontype: 'pe-7s-graph'
    },{
        path: '/historial',
        title: 'Historial de Tratamientos',
        type: 'link',
        icontype: 'fa fa-history'
    },{
        path: '/contacto',
        title: 'Contacto',
        type: 'link',
        icontype: 'fa fa-paper-plane-o'
    }
];

export const ROUTESRolNot: RouteInfo[] = [];

@Component({
    selector: 'sidebar-cmp',
    templateUrl: 'sidebar.component.html',
})

export class SidebarComponent {
    public menuItems: any[];

    user_rol = null;

    constructor(
          private router: Router,
          private sesion_serv: SesionService,
          private api_serv: APIService,
            private http: HttpClient,
    ) {
        this.user_rol  =  this.sesion_serv.getUserRol();
    }

    isNotMobileMenu(){
        if($(window).width() > 991){
            return false;
        }
        return true;
    }

    ngOnInit() {
        var isWindows = navigator.platform.indexOf('Win') > -1 ? true : false;

        var rol = this.sesion_serv.getUserRol();

        if(rol == 1){
            this.menuItems = ROUTESRol1.filter(menuItem => menuItem);
        }else if(rol == 5  || rol == 3){
            this.menuItems = ROUTESRol5_3.filter(menuItem => menuItem);
        }else if(rol == 2){
            this.menuItems = ROUTESRol2.filter(menuItem => menuItem);
        }else if(rol == 6){
            this.menuItems = ROUTESRol6.filter(menuItem => menuItem);
        }else if(rol == 4){
            this.menuItems = ROUTESRol4.filter(menuItem => menuItem);
        }else{
            this.menuItems = ROUTESRolNot.filter(menuItem => menuItem);
        }

        isWindows = navigator.platform.indexOf('Win') > -1 ? true : false;

        if (isWindows){
           // if we are on windows OS we activate the perfectScrollbar function
           $('.sidebar .sidebar-wrapper, .main-panel').perfectScrollbar();
           $('html').addClass('perfect-scrollbar-on');
       } else {
           $('html').addClass('perfect-scrollbar-off');
       }
    }
    ngAfterViewInit(){
        var $sidebarParent = $('.sidebar .nav > li.active .collapse li.active > a').parent().parent().parent();

        var collapseId = $sidebarParent.siblings('a').attr("href");

        $(collapseId).collapse("show");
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

    deleteUser() {
        
        Swal.fire({
          title: '¿Está seguro?',
          text: `Está seguro que desea eliminar su cuenta`,
          icon: 'question',
          showConfirmButton: true,
          showCancelButton: true
        }).then( resp => {

            if ( resp.value ) {

                this.eliminar();  

            }

        });
    }

    eliminar(){

        Swal.fire({
          title: 'Espere',
          text: 'Ejecutando...',
          icon: 'info',
          allowOutsideClick: false
        });
        Swal.showLoading();

        var that = this;

        this.api_serv.deleteQuery(`usuarios/destroy_cuenta/${ this.sesion_serv.getUserId() }`)
        .subscribe({
          next(data : any) {
            console.log(data);

            Swal.fire({
              title: 'Info',
              text: data.message,
              icon: 'info',
            });

            
            that.sesion_serv.resetSesion();
            localStorage.removeItem('email');
            localStorage.removeItem('pass');
            localStorage.removeItem('aviso_privacidad');
            localStorage.removeItem('terminos_condiciones');
            that.router.navigateByUrl('/pages/login');


          },
          error(msg) {
            console.log(msg);
            //console.log(msg.error.error);
            that.tratarError(msg);

          }
        });
                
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
}
