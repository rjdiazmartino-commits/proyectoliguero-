import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './componentes/hero/hero';
import { Header } from './componentes/header/header';
import {Inscripcion} from './componentes/inscripcion/inscripcion';
import { Footer } from './componentes/footer/footer';

@Component({
  imports: [RouterOutlet, Header, Hero, Inscripcion, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('proyecto-liga');
}