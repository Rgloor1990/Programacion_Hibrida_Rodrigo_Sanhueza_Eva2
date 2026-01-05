import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { DatabaseServicio } from '../../servicios/database';
import { PreferenciasService } from '../../servicios/preferencias.service';

@Component({
  selector: 'app-gestion-citas',
  templateUrl: './gestion-citas.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class GestionCitasPage {

  NUEVA_FRASE = '';
  NUEVO_AUTOR = '';
  LISTADO_DE_CITAS: any[] = [];

  permitirBorrar = false;
  fraseInvalida = false;
  autorInvalido = false;

  constructor(
    private DB: DatabaseServicio,
    private preferencias: PreferenciasService
  ) {}

  async ionViewWillEnter() {
    await this.DB.iniciarDB();
    this.permitirBorrar = await this.preferencias.getPermitirBorrar();
    await this.actualizarLista();
  }

  validarFrase() {
    this.fraseInvalida =
      !this.NUEVA_FRASE || this.NUEVA_FRASE.trim().length < 5;
  }

  validarAutor() {
    this.autorInvalido =
      !this.NUEVO_AUTOR || this.NUEVO_AUTOR.trim().length < 2;
  }

  async guardarCita() {
    this.validarFrase();
    this.validarAutor();
    if (this.fraseInvalida || this.autorInvalido) return;

    await this.DB.agregarCita(
      this.NUEVA_FRASE.trim(),
      this.NUEVO_AUTOR.trim()
    );

    this.NUEVA_FRASE = '';
    this.NUEVO_AUTOR = '';
    this.fraseInvalida = false;
    this.autorInvalido = false;

    await this.actualizarLista();
  }

  async actualizarLista() {
    this.LISTADO_DE_CITAS = await this.DB.obtenerCitas();
  }

  async eliminarCita(id: number) {
    if (!this.permitirBorrar) return;
    await this.DB.eliminarCita(id);
    await this.actualizarLista();
  }
}