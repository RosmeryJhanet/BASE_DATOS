import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Notificationservice } from '../../services/notificationservice';
import { NotificationDTO } from '../../models/notificationDTO';

@Component({
  selector: 'app-notificaciones',
  imports: [CommonModule, MatIconModule, MatCardModule, MatButtonModule],
  templateUrl: './notificaciones.html',
  styleUrl: './notificaciones.css',
})
export class Notificaciones implements OnInit {
  notificaciones: NotificationDTO[] = [];

  constructor(
    private nS: Notificationservice,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar() {
    this.nS.misNotificaciones().subscribe({
      next: (data) => {
        this.notificaciones = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status === 404) this.notificaciones = [];
        this.cdr.detectChanges();
      },
    });
  }

  marcarLeida(n: NotificationDTO) {
    if (n.read) return;
    this.nS.marcarLeida(n.idNotification).subscribe({
      next: () => {
        n.read = true;
        this.cdr.detectChanges();
      },
    });
  }

  iconoPorTipo(tipo: string): string {
    switch (tipo) {
      case 'NUEVA_SOLICITUD': return 'mail';
      case 'SOLICITUD_ACEPTADA': return 'check_circle';
      case 'SOLICITUD_RECHAZADA': return 'cancel';
      case 'SOLICITUD_INVALIDADA': return 'warning';
      case 'SOLICITUD_CANCELADA': return 'block';
      case 'CONFIRMACION_TRUEQUE': return 'handshake';
      case 'TRUEQUE_COMPLETADO': return 'celebration';
      default: return 'notifications';
    }
  }
}
