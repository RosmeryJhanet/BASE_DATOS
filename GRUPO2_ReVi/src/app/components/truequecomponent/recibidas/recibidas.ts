import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Barterservice } from '../../../services/barterservice';
import { BarterRequestDetail } from '../../../models/barterRequestDetail';
import { Confirmdialogcomponent } from '../../confirmdialogcomponent/confirmdialogcomponent';

@Component({
  selector: 'app-recibidas',
  imports: [CommonModule, MatIconModule, MatCardModule, MatButtonModule],
  templateUrl: './recibidas.html',
  styleUrl: './recibidas.css',
})
export class Recibidas implements OnInit {
  solicitudes: BarterRequestDetail[] = [];

  constructor(
    private bS: Barterservice,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar() {
    this.bS.recibidas().subscribe({
      next: (data) => {
        this.solicitudes = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status === 404) this.solicitudes = [];
        this.cdr.detectChanges();
      },
    });
  }

  estadoClase(estado: string): string {
    if (estado === 'PENDIENTE') return 'estado-pendiente';
    if (estado === 'ACEPTADA') return 'estado-aceptada';
    if (estado === 'COMPLETADA') return 'estado-completada';
    return 'estado-cerrada';
  }

  aceptar(s: BarterRequestDetail) {
    const dialogRef = this.dialog.open(Confirmdialogcomponent, {
      width: '360px',
      panelClass: 'confirm-dialog-panel',
      data: {
        titulo: 'Aceptar solicitud',
        mensaje: `¿Aceptar la solicitud de ${s.requesterName}? Las demás solicitudes pendientes sobre esta publicación se rechazarán automáticamente.`,
        textoConfirmar: 'Aceptar',
        iconoConfirmar: 'check',
      },
    });

    dialogRef.afterClosed().subscribe((confirmado) => {
      if (!confirmado) return;
      this.bS.aceptar(s.idBarter).subscribe({
        next: () => {
          this.snackBar.open('Solicitud aceptada', 'Cerrar', { duration: 3000 });
          this.cargar();
        },
        error: (err) => {
          this.snackBar.open(err.error ?? 'No se pudo aceptar la solicitud', 'Cerrar', { duration: 3000 });
        },
      });
    });
  }

  rechazar(s: BarterRequestDetail) {
    const dialogRef = this.dialog.open(Confirmdialogcomponent, {
      width: '360px',
      panelClass: 'confirm-dialog-panel',
      data: {
        titulo: 'Rechazar solicitud',
        mensaje: `¿Rechazar la solicitud de ${s.requesterName}?`,
        textoConfirmar: 'Rechazar',
        iconoConfirmar: 'close',
      },
    });

    dialogRef.afterClosed().subscribe((confirmado) => {
      if (!confirmado) return;
      this.bS.rechazar(s.idBarter).subscribe({
        next: () => {
          this.snackBar.open('Solicitud rechazada', 'Cerrar', { duration: 3000 });
          this.cargar();
        },
        error: (err) => {
          this.snackBar.open(err.error ?? 'No se pudo rechazar la solicitud', 'Cerrar', { duration: 3000 });
        },
      });
    });
  }

  confirmar(s: BarterRequestDetail) {
    const dialogRef = this.dialog.open(Confirmdialogcomponent, {
      width: '360px',
      panelClass: 'confirm-dialog-panel',
      data: {
        titulo: 'Confirmar intercambio',
        mensaje: '¿Confirmas que el intercambio físico ya ocurrió?',
        textoConfirmar: 'Confirmar',
        iconoConfirmar: 'check_circle',
      },
    });

    dialogRef.afterClosed().subscribe((confirmado) => {
      if (!confirmado) return;
      this.bS.confirmar(s.idBarter).subscribe({
        next: () => {
          this.snackBar.open('Confirmación registrada', 'Cerrar', { duration: 3000 });
          this.cargar();
        },
        error: (err) => {
          this.snackBar.open(err.error ?? 'No se pudo confirmar el intercambio', 'Cerrar', { duration: 3000 });
        },
      });
    });
  }
}
