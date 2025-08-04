import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LbdModule } from '../lbd/lbd.module';
import { TratamientosRoutes } from './tratamientos.routing';
import { TagInputModule } from 'ngx-chips';
import { NouisliderModule } from 'ng2-nouislider';
import { JwBootstrapSwitchNg2Module } from 'jw-bootstrap-switch-ng2';

import { SugerirComponent } from './sugerir/sugerir.component';
import { AprobarComponent } from './aprobar/aprobar.component';
import { EnCursoComponent } from './en-curso/en-curso.component';
import { FinalizadosComponent } from './finalizados/finalizados.component';
import { MisTtosEnCursoComponent } from './mis-ttos-en-curso/mis-ttos-en-curso.component';
import { FinalizarForestalComponent } from './finalizar-forestal/finalizar-forestal.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(TratamientosRoutes),
        FormsModule,
        ReactiveFormsModule,
        TagInputModule,
        NouisliderModule,
        JwBootstrapSwitchNg2Module,
        LbdModule
    ],
    declarations: [
        SugerirComponent,
        AprobarComponent,
        EnCursoComponent,
        FinalizadosComponent,
        MisTtosEnCursoComponent,
        FinalizarForestalComponent
    ]
})

export class TratamientosModule {}
