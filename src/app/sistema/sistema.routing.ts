import { Routes } from '@angular/router';

import { SistemaComponent } from './sistema.component';

export const SistemaRoutes: Routes = [{
    path: '',
    children: [{
        path: '',
        component: SistemaComponent
    }]
}];
