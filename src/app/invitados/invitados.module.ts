import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LbdModule } from '../lbd/lbd.module';
import { InvitadosRoutes } from './invitados.routing';
import { TagInputModule } from 'ngx-chips';
import { NouisliderModule } from 'ng2-nouislider';
import { JwBootstrapSwitchNg2Module } from 'jw-bootstrap-switch-ng2';

import { UsuariosComponent } from './usuarios/usuarios.component';
import { VisitasComponent } from './visitas/visitas.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(InvitadosRoutes),
        FormsModule,
        ReactiveFormsModule,
        TagInputModule,
        NouisliderModule,
        JwBootstrapSwitchNg2Module,
        LbdModule
    ],
    declarations: [
          UsuariosComponent,
          VisitasComponent
    ]
})

export class InvitadosModule {}
