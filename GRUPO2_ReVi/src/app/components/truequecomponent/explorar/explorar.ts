import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Publicationservice } from '../../../services/publicationservice';
import { CategoryService } from '../../../services/categoryservice';
import { PublicationExplore } from '../../../models/publicationExplore';
import { Category } from '../../../models/category';
import { SolicitarDialogComponent } from '../solicitar-dialog/solicitar-dialog';

@Component({
  selector: 'app-explorar',
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
  ],
  templateUrl: './explorar.html',
  styleUrl: './explorar.css',
})
export class Explorar implements OnInit {
  publicaciones: PublicationExplore[] = [];
  categorias: Category[] = [];

  categoriaSeleccionada: number | null = null;
  busqueda: string = '';

  constructor(
    private pubS: Publicationservice,
    private cS: CategoryService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.cS.list().subscribe({
      next: (data) => {
        this.categorias = data;
        this.cdr.detectChanges();
      },
    });
    this.buscar();
  }

  buscar() {
    const categoryId = this.categoriaSeleccionada ?? undefined;
    const search = this.busqueda?.trim() || undefined;
    this.pubS.explorar(categoryId, search).subscribe({
      next: (data) => {
        this.publicaciones = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status === 404) this.publicaciones = [];
        this.cdr.detectChanges();
      },
    });
  }

  limpiarFiltros() {
    this.categoriaSeleccionada = null;
    this.busqueda = '';
    this.buscar();
  }

  solicitar(publicacion: PublicationExplore) {
    const dialogRef = this.dialog.open(SolicitarDialogComponent, {
      width: '480px',
      data: { publicacion },
    });

    dialogRef.afterClosed().subscribe((creado) => {
      if (creado) {
        this.snackBar.open('Solicitud de trueque enviada correctamente', 'Cerrar', { duration: 3000 });
      }
    });
  }
}
