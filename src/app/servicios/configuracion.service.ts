import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({ providedIn: 'root' })
export class ConfiguracionService {

  permitirBorrarEnInicio: boolean = false;

  async cargarPreferencias() {
    const { value } = await Preferences.get({ key: 'permitir_borrar' });
    this.permitirBorrarEnInicio = value ? JSON.parse(value) : false;
  }

  async guardarPreferencia() {
    await Preferences.set({
      key: 'permitir_borrar',
      value: JSON.stringify(this.permitirBorrarEnInicio)
    });
  }
}