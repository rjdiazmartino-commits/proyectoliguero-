import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-titulo-pagina',
  styleUrl: './titulo-pagina.scss',
  templateUrl: './titulo-pagina.html',
})
export class TituloPagina {
  readonly titulo = input.required<string>();
  readonly texto = input('');
}
