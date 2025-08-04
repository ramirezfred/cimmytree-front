import { Routes } from '@angular/router';

import { EvaluacionFitosanitariaComponent } from './evaluacion-fitosanitaria/evaluacion-fitosanitaria.component';
import { TratamientosComponent } from './tratamientos/tratamientos.component';
import { TiposDaniosComponent } from './tipos-danios/tipos-danios.component';


export const ConfigRoutes: Routes = [
    {
        path: '',
        children: [{
            path: 'evaluacion-fitosanitaria',
            component: EvaluacionFitosanitariaComponent
        },{
            path: 'tipos-tratamientos',
            component: TratamientosComponent
        },{
            path: 'tipos-danios',
            component: TiposDaniosComponent
        }]
    }
];
