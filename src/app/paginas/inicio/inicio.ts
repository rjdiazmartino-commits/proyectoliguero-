import { Component } from '@angular/core';
import { Hero } from '../../componentes/hero/hero';
import { Contacto } from '../../componentes/contacto/contacto';

@Component({
  imports: [Hero, Contacto],
  selector: 'app-inicio',
  styleUrl: './inicio.scss',
  templateUrl: './inicio.html',
})
export class Inicio {}
