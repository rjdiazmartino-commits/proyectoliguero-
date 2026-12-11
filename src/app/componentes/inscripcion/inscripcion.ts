import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';
@Component({
  imports: [FormsModule],
  selector: 'app-inscripcion',
  styleUrl: './inscripcion.scss',
  templateUrl: './inscripcion.html',
})
export class Inscripcion {
  modalAbierto = false;
  name = '';
  email = '';
  telefono = '';

  abrirModal() {
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
  }


  async enviarFormulario() {

    const datos = {
      name: this.name,
      email: this.email,
      telefono: this.telefono
    };

    try {
      const response = await emailjs.send('service_n5hg0ma', 'template_p8dtk77', datos, {publicKey  : 'pVkcd6Q-uqWHVY8tJ'});
      console.log('Correo enviado con éxito:', response);

      this.name = '';
      this.email = '';
      this.telefono = '';

      this.cerrarModal(); 

    } catch (error) {
      alert('Error al enviar el correo. Por favor, inténtalo de nuevo más tarde.');
      console.error('Error al enviar el correo:', error);
    }
  }
}
