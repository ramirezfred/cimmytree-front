import { Routes } from '@angular/router';

import { ContactoComponent } from './contacto.component';

export const ContactoRoutes: Routes = [{
    path: '',
    children: [{
        path: '',
        component: ContactoComponent
    }]
}];
