import { Component, Inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Productservice } from '../../../services/productservice';
import { Barterservice } from '../../../services/barterservice';
import { LoginService } from '../../../services/login-service';
import { ProductDTO } from '../../../models/productDTO';
import { BarterCreate } from '../../../models/barterCreate';
import { PublicationExplore } from '../../../models/publicationExplore';

export interface SolicitarDialogData {
  publicacion: PublicationExplore;
}

@Component({
  selector: 'app-solicitar-dialog',
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './solicitar-dialog.html',
  styleUrl: './solicitar-dialog.css',
})
export class SolicitarDialogComponent implements OnInit {
  misProductos: ProductDTO[] = [];
  seleccionados: Set<number> = new Set();
  mensaje: string = '';
  cargando = false;

  constructor(
    private dialogRef: MatDialogRef<SolicitarDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: SolicitarDialogData,
    private pS: Productservice,
    private bS: Barterservice,
    private loginService: LoginService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const actual = this.loginService.getPerfilUsuario();
    const idActual = actual?.idUser;

    this.pS.list().subscribe({
      next: (data) => {
        this.misProductos = data.filter((p) => p.idUser === idActual && p.productStatus === 'DISPONIBLE');
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status === 404) this.misProductos = [];
      },
    });
  }

  toggleProducto(id: number) {
    if (this.seleccionados.has(id)) {
      this.seleccionados.delete(id);
    } else {
      this.seleccionados.add(id);
    }
  }

  estaSeleccionado(id: number): boolean {
    return this.seleccionados.has(id);
  }

  cancelar() {
    this.dialogRef.close(false);
  }

  enviar() {
    if (this.seleccionados.size === 0) {
      this.snackBar.open('Selecciona al menos un producto para ofrecer', 'Cerrar', { duration: 3000 });
      return;
    }

    const dto = new BarterCreate();
    dto.idPublication = this.data.publicacion.idPublication;
    dto.offeredProductIds = Array.from(this.seleccionados);
    dto.message = this.mensaje;

    this.cargando = true;
    this.bS.crear(dto).subscribe({
      next: () => {
        this.cargando = false;
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.cargando = false;
        this.snackBar.open(err.error ?? 'No se pudo enviar la solicitud', 'Cerrar', { duration: 3000 });
      },
    });
  }
}
