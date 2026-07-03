import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { BarterCreate } from '../models/barterCreate';
import { BarterRequestDetail } from '../models/barterRequestDetail';

const base_url = environment.base;
@Injectable({
  providedIn: 'root',
})
export class Barterservice {
  private url = `${base_url}/api/solicitud`;
  constructor(private http: HttpClient) {}

  crear(dto: BarterCreate) {
    return this.http.post<BarterRequestDetail>(`${this.url}/crear`, dto);
  }
  misSolicitudes() {
    return this.http.get<BarterRequestDetail[]>(`${this.url}/mis-solicitudes`);
  }
  recibidas() {
    return this.http.get<BarterRequestDetail[]>(`${this.url}/recibidas`);
  }
  cancelar(id: number) {
    return this.http.put<BarterRequestDetail>(`${this.url}/${id}/cancelar`, {});
  }
  rechazar(id: number) {
    return this.http.put<BarterRequestDetail>(`${this.url}/${id}/rechazar`, {});
  }
  aceptar(id: number) {
    return this.http.put<BarterRequestDetail>(`${this.url}/${id}/aceptar`, {});
  }
  confirmar(id: number) {
    return this.http.put<BarterRequestDetail>(`${this.url}/${id}/confirmar`, {});
  }
  buscarPorId(id: number) {
    return this.http.get<BarterRequestDetail>(`${this.url}/${id}`);
  }
}
