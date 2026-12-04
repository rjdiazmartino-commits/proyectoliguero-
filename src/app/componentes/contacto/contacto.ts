import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  imports: [FormsModule],
  selector: 'app-contacto',
  styleUrl: './contacto.scss',
  templateUrl: './contacto.html',
})
export class Contacto {
  name = '';
  email = '';
  telefono = '';
  mensaje = '';

  async enviarFormulario() {
    const datos = {
      name: this.name,
      email: this.email,
      telefono: this.telefono,
      mensaje: this.mensaje,
    };

    try {
      const response = await emailjs.send('service_n5hg0ma', 'template_p8dtk77', datos, {
        publicKey: 'pVkcd6Q-uqWHVY8tJ',
      });
      console.log('Correo enviado con éxito:', response);

      this.name = '';
      this.email = '';
      this.telefono = '';
      this.mensaje = '';
    } catch (error) {
      console.error('Error al enviar el correo:', error);
    }
  }
}
