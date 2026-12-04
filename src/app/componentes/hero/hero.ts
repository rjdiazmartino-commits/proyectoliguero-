import { Component } from '@angular/core';
import { Inscripcion } from '../inscripcion/inscripcion';
@Component({
  imports: [Inscripcion],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {}
