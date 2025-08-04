import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LbdModule } from '../lbd/lbd.module';
import { DaniosRoutes } from './danios.routing';
import { TagInputModule } from 'ngx-chips';
import { NouisliderModule } from 'ng2-nouislider';
import { JwBootstrapSwitchNg2Module } from 'jw-bootstrap-switch-ng2';

import { ReportarComponent } from './reportar/reportar.component';
import { ListadoComponent } from './listado/listado.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(DaniosRoutes),
        FormsModule,
        ReactiveFormsModule,
        TagInputModule,
        NouisliderModule,
        JwBootstrapSwitchNg2Module,
        LbdModule
    ],
    declarations: [
        ReportarComponent,
        ListadoComponent
    ]
})

export class DaniosModule {}
