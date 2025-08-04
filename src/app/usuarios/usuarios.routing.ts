import { Routes } from '@angular/router';

import { PersonalOperativoComponent } from './personal-operativo/personal-operativo.component';
import { JefeOperacionesComponent } from './jefe-operaciones/jefe-operaciones.component';
import { JefeGestionForestalComponent } from './jefe-gestion-forestal/jefe-gestion-forestal.component';
import { JefeFinanzasComponent } from './jefe-finanzas/jefe-finanzas.component';

export const UsuariosRoutes: Routes = [
    {
        path: '',
        children: [{
            path: 'personal-operativo',
            component: PersonalOperativoComponent
        },{
            path: 'jefe-operaciones',
            component: JefeOperacionesComponent
        },{
            path: 'jefe-gestion-forestal',
            component: JefeGestionForestalComponent
        },{
            path: 'jefe-finanzas',
            component: JefeFinanzasComponent
        }]
    }
];
