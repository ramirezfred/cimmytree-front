import { Routes } from '@angular/router';

import { IndividuosComponent } from './individuos.component';

export const IndividuosRoutes: Routes = [{
    path: '',
    children: [{
        path: '',
        component: IndividuosComponent
    }]
}];
