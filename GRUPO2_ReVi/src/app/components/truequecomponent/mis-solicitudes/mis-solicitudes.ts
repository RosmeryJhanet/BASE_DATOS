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
  selector: 'app-mis-solicitudes',
  imports: [CommonModule, MatIconModule, MatCardModule, MatButtonModule],
  templateUrl: './mis-solicitudes.html',
  styleUrl: './mis-solicitudes.css',
})
export class MisSolicitudes implements OnInit {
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
    this.bS.misSolicitudes().subscribe({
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

  cancelar(s: BarterRequestDetail) {
    const dialogRef = this.dialog.open(Confirmdialogcomponent, {
      width: '360px',
      panelClass: 'confirm-dialog-panel',
      data: {
        titulo: 'Cancelar solicitud',
        mensaje: '¿Seguro que deseas cancelar esta solicitud de trueque?',
        textoConfirmar: 'Cancelar solicitud',
        iconoConfirmar: 'cancel',
      },
    });

    dialogRef.afterClosed().subscribe((confirmado) => {
      if (!confirmado) return;
      this.bS.cancelar(s.idBarter).subscribe({
        next: () => {
          this.snackBar.open('Solicitud cancelada', 'Cerrar', { duration: 3000 });
          this.cargar();
        },
        error: (err) => {
          this.snackBar.open(err.error ?? 'No se pudo cancelar la solicitud', 'Cerrar', { duration: 3000 });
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
