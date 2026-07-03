import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { NotificationDTO } from '../models/notificationDTO';

const base_url = environment.base;
@Injectable({
  providedIn: 'root',
})
export class Notificationservice {
  private url = `${base_url}/api/notificacion`;
  constructor(private http: HttpClient) {}

  misNotificaciones() {
    return this.http.get<NotificationDTO[]>(`${this.url}/mis-notificaciones`);
  }

  marcarLeida(id: number) {
    return this.http.put<NotificationDTO>(`${this.url}/${id}/leer`, {});
  }
}
