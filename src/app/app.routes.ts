import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Clasificacion } from './paginas/clasificacion/clasificacion';
import { Equipos } from './paginas/equipos/equipos';
import { Calendario } from './paginas/calendario/calendario';
import { Arbitros } from './componentes/arbitros/arbitros';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Liga Norte' },
  { path: 'clasificacion', component: Clasificacion, title: 'Clasificación | Liga Norte' },
  { path: 'equipos', component: Equipos, title: 'Equipos | Liga Norte' },
  { path: 'calendario', component: Calendario, title: 'Calendario | Liga Norte' },
  { path: 'arbitros', component: Arbitros, title: 'Árbitros | Liga Norte' },
  { path: '**', redirectTo: '' },
];
