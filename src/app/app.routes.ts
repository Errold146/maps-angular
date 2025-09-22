import { Routes } from '@angular/router';

import { HousesPageComponent } from './pages/houses-page/houses-page.component';
import { MarkersPageComponent } from './pages/markers-page/markers-page.component';
import { FullscreenMapPageComponent } from './pages/fullscreen-map-page/fullscreen-map-page.component';

export const routes: Routes = [
    {
        path: 'fullscreen',
        component: FullscreenMapPageComponent,
        title: 'Mapa Completo'
    },
    {
        path: 'markers',
        component: MarkersPageComponent,
        title: 'Marcadores'
    },
    {
        path: 'houses',
        component: HousesPageComponent,
        title: 'Propiedades'
    },
    {
        path: '**',
        redirectTo: 'fullscreen'
    },
];
