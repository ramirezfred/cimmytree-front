import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PagesSimplesRoutes } from './pages-simples.routing';

import { IndividualProfileComponent } from './individual-profile/individual-profile.component';
import { VideoComponent } from './video/video.component';
import { AvisoPrivacidadComponent } from './aviso-privacidad/aviso-privacidad.component';
import { TerminosCondicionesComponent } from './terminos-condiciones/terminos-condiciones.component';
import { RegisterComponent } from './register/register.component';

// Import the library
//import { BrowserModule } from '@angular/platform-browser';
import { NgxImageZoomModule } from 'ngx-image-zoom';

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(PagesSimplesRoutes),
        FormsModule,
        ReactiveFormsModule,
        //BrowserModule,
        NgxImageZoomModule
    ],
    declarations: [
        IndividualProfileComponent,
        VideoComponent,
        AvisoPrivacidadComponent,
        TerminosCondicionesComponent,
        RegisterComponent
    ]
})

export class PagesSimplesModule {}
