import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LbdModule } from '../lbd/lbd.module';
import { ConfigRoutes } from './config.routing';
import { TagInputModule } from 'ngx-chips';
import { NouisliderModule } from 'ng2-nouislider';
import { JwBootstrapSwitchNg2Module } from 'jw-bootstrap-switch-ng2';

import { EvaluacionFitosanitariaComponent } from './evaluacion-fitosanitaria/evaluacion-fitosanitaria.component';
import { TratamientosComponent } from './tratamientos/tratamientos.component';
import { TiposDaniosComponent } from './tipos-danios/tipos-danios.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(ConfigRoutes),
        FormsModule,
        ReactiveFormsModule,
        TagInputModule,
        NouisliderModule,
        JwBootstrapSwitchNg2Module,
        LbdModule
    ],
    declarations: [
        EvaluacionFitosanitariaComponent,
        TratamientosComponent,
        TiposDaniosComponent
    ]
})

export class ConfigModule {}
