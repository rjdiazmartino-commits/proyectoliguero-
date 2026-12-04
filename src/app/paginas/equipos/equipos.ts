import { Component } from '@angular/core';
import { TituloPagina } from '../../componentes/titulo-pagina/titulo-pagina';

interface Equipo {
  nombre: string;
  abreviatura: string;
  ciudad: string;
  estadio: string;
  fundacion: number;
  color: string;
  colorTexto: string;
}

@Component({
  imports: [TituloPagina],
  selector: 'app-equipos',
  styleUrl: './equipos.scss',
  templateUrl: './equipos.html',
})
export class Equipos {
  // Equipos de ejemplo (inventados)
  readonly equipos: Equipo[] = [
    {
      nombre: 'Atlético Peñascal',
      abreviatura: 'PEÑ',
      ciudad: 'Peñascal',
      estadio: 'Campo Municipal Peñascal',
      fundacion: 1948,
      color: '#b3261e',
      colorTexto: '#fff',
    },
    {
      nombre: 'CD Robledal',
      abreviatura: 'ROB',
      ciudad: 'Robledal',
      estadio: 'Campo El Roble',
      fundacion: 1923,
      color: '#1f6b3a',
      colorTexto: '#fff',
    },
    {
      nombre: 'CF Las Hayas',
      abreviatura: 'HAY',
      ciudad: 'Las Hayas',
      estadio: 'Campo Las Hayas',
      fundacion: 1974,
      color: '#7a1f3d',
      colorTexto: '#fff',
    },
    {
      nombre: 'CF Puertoalto',
      abreviatura: 'PUE',
      ciudad: 'Puertoalto',
      estadio: 'Estadio El Muelle',
      fundacion: 1919,
      color: '#10233f',
      colorTexto: '#f2a93b',
    },
    {
      nombre: 'Deportivo Altamar',
      abreviatura: 'ALT',
      ciudad: 'Altamar',
      estadio: 'Estadio Altamar',
      fundacion: 1927,
      color: '#4b2e83',
      colorTexto: '#fff',
    },
    {
      nombre: 'SD Monteluz',
      abreviatura: 'MON',
      ciudad: 'Monteluz',
      estadio: 'Campo de Monteluz',
      fundacion: 1956,
      color: '#e3b505',
      colorTexto: '#1a1a1a',
    },
    {
      nombre: 'UD Costafaro',
      abreviatura: 'COS',
      ciudad: 'Costafaro',
      estadio: 'Estadio El Faro',
      fundacion: 1962,
      color: '#3a8dde',
      colorTexto: '#fff',
    },
    {
      nombre: 'Unión Villarría',
      abreviatura: 'VIL',
      ciudad: 'Villarría',
      estadio: 'Estadio La Ría',
      fundacion: 1931,
      color: '#1d4e89',
      colorTexto: '#fff',
    },
  ];
}
