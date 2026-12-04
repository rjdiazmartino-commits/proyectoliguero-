import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  imports: [FormsModule],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  modalAbierto = false;
  nombre = '';
  apellidos = '';
  telefono = '';
  comentario = '';

  abrirModal() {
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
  }

  async enviarDuda() {
    const datos = {
      name: `${this.nombre} ${this.apellidos}`,
      nombre: this.nombre,
      apellidos: this.apellidos,
      telefono: this.telefono,
      comentario: this.comentario,
    };

    try {
      const response = await emailjs.send('service_n5hg0ma', 'template_p8dtk77', datos, {
        publicKey: 'pVkcd6Q-uqWHVY8tJ',
      });
      console.log('Duda enviada con éxito:', response);

      this.nombre = '';
      this.apellidos = '';
      this.telefono = '';
      this.comentario = '';

      this.cerrarModal();
    } catch (error) {
      console.error('Error al enviar la duda:', error);
    }
  }
}
