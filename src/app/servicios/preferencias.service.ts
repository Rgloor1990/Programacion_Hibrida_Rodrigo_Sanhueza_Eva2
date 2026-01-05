import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

/**
 * Servicio encargado de manejar las configuraciones persistentes
 * de la aplicación mediante el plugin Preferences.
 */
@Injectable({
  providedIn: 'root'
})
export class PreferenciasService {

  private readonly KEY = 'permitir_borrar_citas';

  /**
   * Guarda la preferencia de permitir borrar citas.
   */
  async setPermitirBorrar(valor: boolean): Promise<void> {
    await Preferences.set({
      key: this.KEY,
      value: String(valor)
    });
  }

  /**
   * Obtiene la preferencia de permitir borrar citas.
   */
  async getPermitirBorrar(): Promise<boolean> {
    const { value } = await Preferences.get({ key: this.KEY });
    return value === 'true';
  }
}