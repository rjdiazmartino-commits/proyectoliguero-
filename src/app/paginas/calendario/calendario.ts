import { Component } from '@angular/core';
import { TituloPagina } from '../../componentes/titulo-pagina/titulo-pagina';

interface Partido {
  hora: string;
  local: string;
  visitante: string;
  golesLocal?: number;
  golesVisitante?: number;
}

interface Jornada {
  numero: number;
  fecha: string;
  partidos: Partido[];
}

@Component({
  imports: [TituloPagina],
  selector: 'app-calendario',
  styleUrl: './calendario.scss',
  templateUrl: './calendario.html',
})
export class Calendario {
  readonly jornadaActual = 7;

  // Calendario de ejemplo: las jornadas jugadas llevan el resultado
  readonly jornadas: Jornada[] = [
    {
      numero: 1,
      fecha: '13 sep 2026',
      partidos: [
        { hora: '11:00', local: 'CD Robledal', visitante: 'Deportivo Altamar', golesLocal: 3, golesVisitante: 1 },
        { hora: '12:30', local: 'Unión Villarría', visitante: 'CF Las Hayas', golesLocal: 0, golesVisitante: 1 },
        { hora: '16:00', local: 'Atlético Peñascal', visitante: 'UD Costafaro', golesLocal: 3, golesVisitante: 1 },
        { hora: '18:00', local: 'CF Puertoalto', visitante: 'SD Monteluz', golesLocal: 0, golesVisitante: 0 },
      ],
    },
    {
      numero: 2,
      fecha: '27 sep 2026',
      partidos: [
        { hora: '11:00', local: 'Deportivo Altamar', visitante: 'SD Monteluz', golesLocal: 0, golesVisitante: 1 },
        { hora: '12:30', local: 'UD Costafaro', visitante: 'CF Puertoalto', golesLocal: 1, golesVisitante: 2 },
        { hora: '16:00', local: 'CF Las Hayas', visitante: 'Atlético Peñascal', golesLocal: 3, golesVisitante: 1 },
        { hora: '18:00', local: 'CD Robledal', visitante: 'Unión Villarría', golesLocal: 0, golesVisitante: 2 },
      ],
    },
    {
      numero: 3,
      fecha: '11 oct 2026',
      partidos: [
        { hora: '11:00', local: 'Unión Villarría', visitante: 'Deportivo Altamar', golesLocal: 0, golesVisitante: 1 },
        { hora: '12:30', local: 'Atlético Peñascal', visitante: 'CD Robledal', golesLocal: 3, golesVisitante: 2 },
        { hora: '16:00', local: 'CF Puertoalto', visitante: 'CF Las Hayas', golesLocal: 0, golesVisitante: 0 },
        { hora: '18:00', local: 'SD Monteluz', visitante: 'UD Costafaro', golesLocal: 2, golesVisitante: 0 },
      ],
    },
    {
      numero: 4,
      fecha: '25 oct 2026',
      partidos: [
        { hora: '11:00', local: 'Deportivo Altamar', visitante: 'UD Costafaro', golesLocal: 2, golesVisitante: 1 },
        { hora: '12:30', local: 'CF Las Hayas', visitante: 'SD Monteluz', golesLocal: 3, golesVisitante: 1 },
        { hora: '16:00', local: 'CD Robledal', visitante: 'CF Puertoalto', golesLocal: 0, golesVisitante: 1 },
        { hora: '18:00', local: 'Unión Villarría', visitante: 'Atlético Peñascal', golesLocal: 1, golesVisitante: 1 },
      ],
    },
    {
      numero: 5,
      fecha: '8 nov 2026',
      partidos: [
        { hora: '11:00', local: 'Atlético Peñascal', visitante: 'Deportivo Altamar', golesLocal: 1, golesVisitante: 0 },
        { hora: '12:30', local: 'CF Puertoalto', visitante: 'Unión Villarría', golesLocal: 2, golesVisitante: 1 },
        { hora: '16:00', local: 'SD Monteluz', visitante: 'CD Robledal', golesLocal: 3, golesVisitante: 2 },
        { hora: '18:00', local: 'UD Costafaro', visitante: 'CF Las Hayas', golesLocal: 0, golesVisitante: 1 },
      ],
    },
    {
      numero: 6,
      fecha: '22 nov 2026',
      partidos: [
        { hora: '11:00', local: 'Deportivo Altamar', visitante: 'CF Las Hayas', golesLocal: 1, golesVisitante: 1 },
        { hora: '12:30', local: 'CD Robledal', visitante: 'UD Costafaro', golesLocal: 0, golesVisitante: 1 },
        { hora: '16:00', local: 'Unión Villarría', visitante: 'SD Monteluz', golesLocal: 1, golesVisitante: 1 },
        { hora: '18:00', local: 'Atlético Peñascal', visitante: 'CF Puertoalto', golesLocal: 5, golesVisitante: 0 },
      ],
    },
    {
      numero: 7,
      fecha: '6 dic 2026',
      partidos: [
        { hora: '11:00', local: 'CF Puertoalto', visitante: 'Deportivo Altamar' },
        { hora: '12:30', local: 'SD Monteluz', visitante: 'Atlético Peñascal' },
        { hora: '16:00', local: 'UD Costafaro', visitante: 'Unión Villarría' },
        { hora: '18:00', local: 'CF Las Hayas', visitante: 'CD Robledal' },
      ],
    },
    {
      numero: 8,
      fecha: '20 dic 2026',
      partidos: [
        { hora: '11:00', local: 'Deportivo Altamar', visitante: 'CD Robledal' },
        { hora: '12:30', local: 'CF Las Hayas', visitante: 'Unión Villarría' },
        { hora: '16:00', local: 'UD Costafaro', visitante: 'Atlético Peñascal' },
        { hora: '18:00', local: 'SD Monteluz', visitante: 'CF Puertoalto' },
      ],
    },
    {
      numero: 9,
      fecha: '17 ene 2027',
      partidos: [
        { hora: '11:00', local: 'SD Monteluz', visitante: 'Deportivo Altamar' },
        { hora: '12:30', local: 'CF Puertoalto', visitante: 'UD Costafaro' },
        { hora: '16:00', local: 'Atlético Peñascal', visitante: 'CF Las Hayas' },
        { hora: '18:00', local: 'Unión Villarría', visitante: 'CD Robledal' },
      ],
    },
    {
      numero: 10,
      fecha: '31 ene 2027',
      partidos: [
        { hora: '11:00', local: 'Deportivo Altamar', visitante: 'Unión Villarría' },
        { hora: '12:30', local: 'CD Robledal', visitante: 'Atlético Peñascal' },
        { hora: '16:00', local: 'CF Las Hayas', visitante: 'CF Puertoalto' },
        { hora: '18:00', local: 'UD Costafaro', visitante: 'SD Monteluz' },
      ],
    },
    {
      numero: 11,
      fecha: '14 feb 2027',
      partidos: [
        { hora: '11:00', local: 'UD Costafaro', visitante: 'Deportivo Altamar' },
        { hora: '12:30', local: 'SD Monteluz', visitante: 'CF Las Hayas' },
        { hora: '16:00', local: 'CF Puertoalto', visitante: 'CD Robledal' },
        { hora: '18:00', local: 'Atlético Peñascal', visitante: 'Unión Villarría' },
      ],
    },
    {
      numero: 12,
      fecha: '28 feb 2027',
      partidos: [
        { hora: '11:00', local: 'Deportivo Altamar', visitante: 'Atlético Peñascal' },
        { hora: '12:30', local: 'Unión Villarría', visitante: 'CF Puertoalto' },
        { hora: '16:00', local: 'CD Robledal', visitante: 'SD Monteluz' },
        { hora: '18:00', local: 'CF Las Hayas', visitante: 'UD Costafaro' },
      ],
    },
    {
      numero: 13,
      fecha: '14 mar 2027',
      partidos: [
        { hora: '11:00', local: 'CF Las Hayas', visitante: 'Deportivo Altamar' },
        { hora: '12:30', local: 'UD Costafaro', visitante: 'CD Robledal' },
        { hora: '16:00', local: 'SD Monteluz', visitante: 'Unión Villarría' },
        { hora: '18:00', local: 'CF Puertoalto', visitante: 'Atlético Peñascal' },
      ],
    },
    {
      numero: 14,
      fecha: '28 mar 2027',
      partidos: [
        { hora: '11:00', local: 'Deportivo Altamar', visitante: 'CF Puertoalto' },
        { hora: '12:30', local: 'Atlético Peñascal', visitante: 'SD Monteluz' },
        { hora: '16:00', local: 'Unión Villarría', visitante: 'UD Costafaro' },
        { hora: '18:00', local: 'CD Robledal', visitante: 'CF Las Hayas' },
      ],
    },
  ];
}
