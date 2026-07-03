import { Component, OnInit, Input, ChangeDetectorRef } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Productservice } from '../../../services/productservice';
import { CategoryService } from '../../../services/categoryservice';
import { Usuarioservice } from '../../../services/usuarioservice';
import { Publicationservice } from '../../../services/publicationservice';
import { LoginService } from '../../../services/login-service';
import { ProductDTO } from '../../../models/productDTO';
import { Category } from '../../../models/category';
import { Usuario } from '../../../models/usuario';
import { PublicationDTO } from '../../../models/publicationDTO';
import { Confirmdialogcomponent } from '../../confirmdialogcomponent/confirmdialogcomponent';
import { PublicarDialogComponent } from '../../truequecomponent/publicar-dialog/publicar-dialog';

import { forkJoin, of } from 'rxjs';

@Component({
  selector: 'app-product-list',
  imports: [MatIconModule, MatCardModule, MatButtonModule, RouterLink, CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  @Input() soloPropios = false;
  @Input() mostrarTitulo = true;

  productos: ProductDTO[] = [];
  categorias: Category[] = [];
  usuarios: Usuario[] = [];
  publicaciones: PublicationDTO[] = [];

  constructor(
    private pS: Productservice,
    private cS: CategoryService,
    private uS: Usuarioservice,
    private pubS: Publicationservice,
    private loginService: LoginService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    forkJoin({
      categorias: this.cS.list(),
      usuarios: this.uS.list(),
      publicaciones: this.soloPropios ? this.pubS.listar() : of([]),
    }).subscribe({
      next: (res: any) => {
        this.categorias = res.categorias;
        this.usuarios = res.usuarios;
        this.publicaciones = res.publicaciones ?? [];
        this.cargarProductos();
      },
      error: (err) => {
        console.error('Error al cargar dependencias en la lista:', err);
        this.cargarProductos();
      }
    });
  }

  getCategoryName(id: number): string {
    const c = this.categorias.find((x) => x.idCategory === id);
    return c ? c.nameCategory : 'Sin categoría';
  }

  getUserName(id: number): string {
    const u = this.usuarios.find((x) => x.idUser === id);
    return u ? `${u.userName} ${u.userLastName}` : 'Desconocido';
  }

  estadoClase(estado: string): string {
    if (estado === 'DISPONIBLE') return 'estado-disponible';
    if (estado === 'RESERVADO') return 'estado-reservado';
    return 'estado-trucado';
  }

  puedeEliminar(p: ProductDTO): boolean {
    return p.productStatus === 'DISPONIBLE';
  }

  editarUrl(id: number): string[] {
    return this.soloPropios ? ['/trueques/productos/edits', String(id)] : ['/productos/edits', String(id)];
  }

  yaPublicado(idProduct: number): boolean {
    return this.publicaciones.some((pub) => pub.idProduct === idProduct);
  }

  puedePublicar(p: ProductDTO): boolean {
    return this.soloPropios && p.productStatus === 'DISPONIBLE' && !this.yaPublicado(p.iddProduct);
  }

  publicar(p: ProductDTO) {
    const dialogRef = this.dialog.open(PublicarDialogComponent, {
      width: '400px',
      data: { nombreProducto: p.nameProduct },
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (!resultado) return;

      const dto = new PublicationDTO();
      dto.namePublication = resultado.namePublication;
      dto.typePublication = resultado.typePublication;
      dto.creationDate = new Date().toISOString().substring(0, 10);
      dto.status = true;
      dto.idProduct = p.iddProduct;

      this.pubS.registrar(dto).subscribe({
        next: () => {
          this.snackBar.open('Producto publicado correctamente', 'Cerrar', { duration: 3000 });
          this.ngOnInit();
        },
        error: (err) => {
          this.snackBar.open(err.error ?? 'No se pudo publicar el producto', 'Cerrar', { duration: 3000 });
        },
      });
    });
  }

  cargarProductos() {
    this.pS.list().subscribe({
      next: (data) => {
        if (this.soloPropios) {
          const actual = this.loginService.getPerfilUsuario();
          const idActual = actual?.idUser;
          this.productos = data.filter((p) => p.idUser === idActual);
        } else {
          this.productos = data;
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status === 404) this.productos = [];
      },
    });
  }

  eliminar(id: number) {
    const dialogRef = this.dialog.open(Confirmdialogcomponent, {
      width: '360px',
      panelClass: 'confirm-dialog-panel',
      data: { titulo: 'Eliminar producto', mensaje: '¿Seguro que deseas eliminar este producto?' },
    });

    dialogRef.afterClosed().subscribe((confirmado) => {
      if (!confirmado) return;
      this.pS.delete(id).subscribe({
        next: () => {
          this.snackBar.open('Producto eliminado correctamente', 'Cerrar', { duration: 3000 });
          this.cargarProductos();
        },
        error: (err) => {
          this.snackBar.open(err.error ?? 'No se pudo eliminar el producto', 'Cerrar', { duration: 3000 });
        },
      });
    });
  }
}
