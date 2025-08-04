import { Routes } from '@angular/router';

import { HistorialComponent } from './historial.component';

export const HistorialRoutes: Routes = [{
    path: '',
    children: [{
        path: '',
        component: HistorialComponent
    }]
}];
