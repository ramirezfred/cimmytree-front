import { Routes } from '@angular/router';

import { ReportarComponent } from './reportar/reportar.component';
import { ListadoComponent } from './listado/listado.component';

export const DaniosRoutes: Routes = [
    {
        path: '',
        children: [{
            path: 'reportar-danio',
            component: ReportarComponent
        },{
            path: 'listado-danios',
            component: ListadoComponent
        }]
    }
];
