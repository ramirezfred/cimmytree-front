import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LbdModule } from '../lbd/lbd.module';
import { UsuariosRoutes } from './usuarios.routing';
import { TagInputModule } from 'ngx-chips';
import { NouisliderModule } from 'ng2-nouislider';
import { JwBootstrapSwitchNg2Module } from 'jw-bootstrap-switch-ng2';

import { PersonalOperativoComponent } from './personal-operativo/personal-operativo.component';
import { JefeOperacionesComponent } from './jefe-operaciones/jefe-operaciones.component';
import { JefeGestionForestalComponent } from './jefe-gestion-forestal/jefe-gestion-forestal.component';
import { JefeFinanzasComponent } from './jefe-finanzas/jefe-finanzas.component';


@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(UsuariosRoutes),
        FormsModule,
        ReactiveFormsModule,
        TagInputModule,
        NouisliderModule,
        JwBootstrapSwitchNg2Module,
        LbdModule
    ],
    declarations: [
          PersonalOperativoComponent,
          JefeOperacionesComponent,
          JefeGestionForestalComponent,
          JefeFinanzasComponent,
    ]
})

export class UsuariosModule {}
