import { Routes } from '@angular/router';

import { UsuariosComponent } from './usuarios/usuarios.component';
import { VisitasComponent } from './visitas/visitas.component';

export const InvitadosRoutes: Routes = [
    {
        path: '',
        children: [{
            path: 'usuarios',
            component: UsuariosComponent
        },{
            path: 'visitas',
            component: VisitasComponent
        }]
    }
];
