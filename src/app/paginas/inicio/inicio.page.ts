import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DatabaseServicio } from '../../servicios/database';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    RouterModule   
  ]
})
export class InicioPage implements OnInit {

  cita: any = null;

  constructor(private db: DatabaseServicio) {}

  async ngOnInit() {
    await this.db.iniciarDB();
    const citas = await this.db.obtenerCitas();

    if (citas.length > 0) {
      const random = Math.floor(Math.random() * citas.length);
      this.cita = citas[random];
    }
  }
}