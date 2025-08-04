import { Routes } from '@angular/router';

import { SugerirComponent } from './sugerir/sugerir.component';
import { AprobarComponent } from './aprobar/aprobar.component';
import { EnCursoComponent } from './en-curso/en-curso.component';
import { FinalizadosComponent } from './finalizados/finalizados.component';
import { MisTtosEnCursoComponent } from './mis-ttos-en-curso/mis-ttos-en-curso.component';
import { FinalizarForestalComponent } from './finalizar-forestal/finalizar-forestal.component';

export const TratamientosRoutes: Routes = [
    {
        path: '',
        children: [{
            path: 'sugerir-tratamiento',
            component: SugerirComponent
        }/*,{
            path: 'sugerir-tratamiento/:individuo_num',
            component: SugerirComponent
        }*/,{
            path: 'aprobar-tratamiento',
            component: AprobarComponent
        },{
            path: 'tratamientos-en-curso',
            component: EnCursoComponent
        },{
            path: 'tratamientos-finalizados',
            component: FinalizadosComponent
        },{
            path: 'mis-tratamientos-en-curso',
            component: MisTtosEnCursoComponent
        },{
            path: 'finalizar-forestal',
            component: FinalizarForestalComponent
        }]
    }
];
