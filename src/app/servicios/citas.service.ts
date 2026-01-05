import { Injectable } from '@angular/core';

export interface Cita {
  frase: string;
  autor: string;
}

@Injectable({
  providedIn: 'root'
})
export class CitasService {

  private LISTA_CITAS: Cita[] = [
    {
      frase: 'La educación es el arma más poderosa para mejorar la vida de las personas',
      autor: 'Gabriela Mistral'
    },
    {
      frase: 'El deber cumplido da tranquilidad al espíritu',
      autor: 'Arturo Prat'
    }
  ];

  obtenerCitas(): Cita[] {
    return this.LISTA_CITAS;
  }

  agregarCita(nuevaCita: Cita) {
    this.LISTA_CITAS.push(nuevaCita);
  }

  eliminarCita(indice: number) {
    this.LISTA_CITAS.splice(indice, 1);
  }

  obtenerAleatoria(): Cita {
    const indice = Math.floor(Math.random() * this.LISTA_CITAS.length);
    return this.LISTA_CITAS[indice];
  }
}
