import { Component } from '@angular/core';
import { TituloPagina } from '../../componentes/titulo-pagina/titulo-pagina';

interface Fila {
  equipo: string;
  pj: number;
  g: number;
  e: number;
  p: number;
  gf: number;
  gc: number;
  pts: number;
}

@Component({
  imports: [TituloPagina],
  selector: 'app-clasificacion',
  styleUrl: './clasificacion.scss',
  templateUrl: './clasificacion.html',
})
export class Clasificacion {
  // Datos de ejemplo después de la jornada 6 (cuadran con los resultados del calendario)
  readonly clasificacion: Fila[] = [
    { equipo: 'CF Las Hayas', pj: 6, g: 4, e: 2, p: 0, gf: 9, gc: 3, pts: 14 },
    { equipo: 'Atlético Peñascal', pj: 6, g: 4, e: 1, p: 1, gf: 14, gc: 7, pts: 13 },
    { equipo: 'SD Monteluz', pj: 6, g: 3, e: 2, p: 1, gf: 8, gc: 6, pts: 11 },
    { equipo: 'CF Puertoalto', pj: 6, g: 3, e: 2, p: 1, gf: 5, gc: 7, pts: 11 },
    { equipo: 'Deportivo Altamar', pj: 6, g: 2, e: 1, p: 3, gf: 5, gc: 7, pts: 7 },
    { equipo: 'Unión Villarría', pj: 6, g: 1, e: 2, p: 3, gf: 5, gc: 6, pts: 5 },
    { equipo: 'CD Robledal', pj: 6, g: 1, e: 0, p: 5, gf: 7, gc: 11, pts: 3 },
    { equipo: 'UD Costafaro', pj: 6, g: 1, e: 0, p: 5, gf: 4, gc: 10, pts: 3 },
  ];
}
