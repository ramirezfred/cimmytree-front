import { Routes } from '@angular/router';

import { IndividualProfileComponent } from './individual-profile/individual-profile.component';
import { AvisoPrivacidadComponent } from './aviso-privacidad/aviso-privacidad.component';
import { TerminosCondicionesComponent } from './terminos-condiciones/terminos-condiciones.component';
import { VideoComponent } from './video/video.component';
import { RegisterComponent } from './register/register.component';

export const PagesSimplesRoutes: Routes = [{
    path: '',
    children: [ {
        path: 'individual-profile/:individuo_id',
        component: IndividualProfileComponent
    },{
        path: 'aviso-privacidad',
        component: AvisoPrivacidadComponent
    },{
        path: 'terminos-condiciones',
        component: TerminosCondicionesComponent
    },{
        path: 'video',
        component: VideoComponent
    },{
        path: 'register',
        component: RegisterComponent
    }]
}];
