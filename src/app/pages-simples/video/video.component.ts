import { Component, OnInit, ElementRef, AfterViewInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

//Mis imports
import { APIService } from '../../services/API/API.service';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';

import { Map, marker, tileLayer, icon } from 'leaflet';

declare var $:any;

@Component({
    selector: 'video-cmp',
    templateUrl: './video.component.html'
})

export class VideoComponent implements OnInit{

    myThumbnail = "../../../assets/img/individuos.PNG";
    myFullresImage = "../../../assets/img/individuos.PNG";


    map : any = null;
    

    constructor(
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private api_serv: APIService,
        private http: HttpClient,
    )
    {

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
        this.checkFullPageBackgroundImage();

        setTimeout(function(){
            // after 1000 ms we add the class animated to the login/register card
            $('.card').removeClass('card-hidden');
        }, 700)

    }

    ngAfterViewInit(){
        
      // setTimeout(()=>{
            
      //     //this.irA();
      //     this.router.navigateByUrl('/dashboard');

      //  },4000);

      //this.getMarcadores();

    }

    irA(){
      this.router.navigateByUrl('/dashboard');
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

    getMarcadores(flag_alert = true){

      if(flag_alert){
        Swal.fire({
          title: 'Espere',
          text: 'Cargando...',
          icon: 'info',
          allowOutsideClick: false
        });
        Swal.showLoading();
      }
    
      var datos = {};

      var that = this;

      this.api_serv.getQuery(`individuos/get/marcadores`)
      //this.api_serv.getQuery(`pruebas/individuos/get/marcadores`)
      .subscribe({
        next(data : any) {
          console.log(data);


          setTimeout(()=>{
          
            that.initMap(data.coleccion); 
            Swal.close ();

          },150);


        },
        error(msg) {
          console.log(msg);

          that.tratarError(msg);

        }
      });

    }

    initMap(marcadores){
      this.map = new Map('map').setView([19.5294978,-98.8531902], 13);
      //const map = new Map('map').setView([marcadores[0].lat,marcadores[0].lng], 13);

      // tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      //     maxZoom: 19,
      //     attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      // }).addTo(this.map);

      tileLayer('https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.jpg', {
        minZoom: 0,
        maxZoom: 20,
        attribution: '&copy; CNES, Distribution Airbus DS, © Airbus DS, © PlanetObserver (Contains Copernicus Data) | &copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        //ext: 'jpg'
      }).addTo(this.map);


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
          //this.getIndividuo(point.id, false);
        });
      });

      this.map.fitBounds([
        ...marcadores.map( point => [point.lat,point.lng] as [number,number] )
      ]);

    }

    centrarMap(lat,lng){

      this.map.fitBounds([[lat,lng]]);

    }


    

    
}
