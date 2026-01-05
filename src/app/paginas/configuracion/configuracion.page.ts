import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PreferenciasService } from '../../servicios/preferencias.service';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ConfiguracionPage implements OnInit {

  permitirBorrar = false;

  constructor(private preferencias: PreferenciasService) {}

  async ngOnInit() {
    this.permitirBorrar = await this.preferencias.getPermitirBorrar();
  }

  async guardarConfiguracion() {
    await this.preferencias.setPermitirBorrar(this.permitirBorrar);
  }
}