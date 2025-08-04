import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layouts/admin/admin-layout.component';
import { AuthLayoutComponent } from './layouts/auth/auth-layout.component';
import { SimpleLayoutComponent } from './layouts/simple/simple-layout.component';

import { AuthGuard } from './guards/auth.guard';

export const AppRoutes: Routes = [{
        path: '',
        //redirectTo: 'pages/login',
        redirectTo: 'dashboard',
        pathMatch: 'full',
    },{
        path: '',
        component: AdminLayoutComponent,
        children: [{
            path: '',
            loadChildren: () => import('./dashboard/dashboard.module').then(x=>x.DashboardModule),
            canActivate: [ AuthGuard ]
        },{
            path: 'components',
            loadChildren: () => import('./components/components.module').then(x=>x.ComponentsModule)
        },{
            path: 'forms',
            loadChildren: () => import('./forms/forms.module').then(x=>x.Forms)
        },{
            path: 'tables',
            loadChildren: () => import('./tables/tables.module').then(x=>x.TablesModule)
        },{
            path: 'maps',
            loadChildren: () => import('./maps/maps.module').then(x=>x.MapsModule)
        },{
            path: 'charts',
            loadChildren: () => import('./charts/charts.module').then(x=>x.ChartsModule)
        },{
            path: 'usuarios',
            loadChildren: () => import('./usuarios/usuarios.module').then(x=>x.UsuariosModule)
        },{
            path: 'config',
            loadChildren: () => import('./config/config.module').then(x=>x.ConfigModule)
        },{
            path: 'individuos',
            loadChildren: () => import('./individuos/individuos.module').then(x=>x.IndividuosModule)
        },{
            path: 'tratamientos',
            loadChildren: () => import('./tratamientos/tratamientos.module').then(x=>x.TratamientosModule)
        },{
            path: 'danios',
            loadChildren: () => import('./danios/danios.module').then(x=>x.DaniosModule)
        },{
            path: 'historial',
            loadChildren: () => import('./historial/historial.module').then(x=>x.HistorialModule)
        },{
            path: 'invitados',
            loadChildren: () => import('./invitados/invitados.module').then(x=>x.InvitadosModule)
        },{
            path: 'contacto',
            loadChildren: () => import('./contacto/contacto.module').then(x=>x.ContactoModule)
        },{
            path: 'sistema',
            loadChildren: () => import('./sistema/sistema.module').then(x=>x.SistemaModule)
        },


        {
            path: '',
            loadChildren: () => import('./userpage/user.module').then(x=>x.UserModule)
        }]
        },{
            path: '',
            component: AuthLayoutComponent,
            children: [{
                path: 'pages',
                loadChildren: () => import('./pages/pages.module').then(x=>x.PagesModule)
            }]
        },{
            path: '',
            component: SimpleLayoutComponent,
            children: [{
                path: 'pages-simples',
                loadChildren: () => import('./pages-simples/pages-simples.module').then(x=>x.PagesSimplesModule)
            }]
        }
];
