import { Component, inject, signal, OnInit } from '@angular/core';

import { Arbitro, ArbitrosService } from '../../servicios/arbitros';


@Component({
  imports: [],
  selector: 'app-arbitros',
  styleUrl: './arbitros.scss',
  templateUrl: './arbitros.html',
})
export class Arbitros implements OnInit{

  private arbitrosService = inject(ArbitrosService)


  arbitros = signal <Arbitro[]>([])
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
  this.arbitrosService.obtenerArbitros();
  }

  //cargar
  cargarArbitros() {
    this.arbitrosService.obtenerArbitros().subscribe({
      next: (datos) => {
        this.cargando.set(false);
        this.arbitros.set(datos);
      },
      error: (error) => {
        console.log(error);
        this.cargando.set(false);
      }
    })
  }
}
