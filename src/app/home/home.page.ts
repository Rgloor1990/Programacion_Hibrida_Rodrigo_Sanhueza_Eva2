import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonButtons, IonButton, IonIcon, IonFab, IonFabButton 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { settingsOutline, add } from 'ionicons/icons';
import { DatabaseServicio } from '../servicios/database';
import { TarjetaCitaComponent } from '../componentes/tarjeta-cita/tarjeta-cita.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    TarjetaCitaComponent,
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonButtons, IonButton, IonIcon, IonFab, IonFabButton
  ]
})
export class HomePage implements OnInit {
  listaCitas: any[] = [];
  // Inicializamos citaActual para evitar errores en el HTML previa la caraga de la DB
  citaActual: any = { frase: 'Cargando...', autor: '' };

  constructor(private database: DatabaseServicio) {
    // Registro de íconos en la vista HTML
    addIcons({ settingsOutline, add });
  }

  async ngOnInit() {
    await this.database.iniciarDB();
  }

  async ionViewWillEnter() {
    await this.cargarDatos();
  }

  async cargarDatos() {
    this.listaCitas = await this.database.obtenerCitas();
    
    // Mecanismo de selección aleatoria de frases
    if (this.listaCitas.length > 0) {
      const randomIdx = Math.floor(Math.random() * this.listaCitas.length);
      this.citaActual = this.listaCitas[randomIdx];
    }
  }

  async eliminar(id: number) {
    await this.database.eliminarCita(id);
    await this.cargarDatos();
  }
}