import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Cita } from '../../servicios/citas.service';

@Component({
  selector: 'app-tarjeta-cita',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './tarjeta-cita.component.html'
})
export class TarjetaCitaComponent {
  @Input() CITA_DATA!: Cita;
  @Input() MOSTRAR_BOTON_BORRAR: boolean = false;
  @Output() AL_BORRAR = new EventEmitter<void>();

  ejecutarBorrado() {
    this.AL_BORRAR.emit();
  }
}