import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';

import { ProductDTO } from '../../../models/productDTO';
import { Category } from '../../../models/category';
import { Usuario } from '../../../models/usuario';
import { Productservice } from '../../../services/productservice';
import { CategoryService } from '../../../services/categoryservice';
import { Usuarioservice } from '../../../services/usuarioservice';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-product-search',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    CommonModule,
  ],
  templateUrl: './product-search.html',
  styleUrl: './product-search.css',
})
export class ProductSearch implements OnInit {
  form: FormGroup;
  resultado: ProductDTO | null = null;
  noEncontrado: boolean = false;

  categorias: Category[] = [];
  usuarios: Usuario[] = [];

  constructor(
    private pS: Productservice,
    private cS: CategoryService,
    private uS: Usuarioservice,
    private formBuilder: FormBuilder,
    private cdr: ChangeDetectorRef,
  ) {
    this.form = this.formBuilder.group({
      id: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    forkJoin({
      categorias: this.cS.list(),
      usuarios: this.uS.list(),
    }).subscribe({
      next: (res) => {
        this.categorias = res.categorias;
        this.usuarios = res.usuarios;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar dependencias en la busqueda:', err);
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

  buscar(): void {
    if (this.form.valid) {
      const id = Number(this.form.value.id);
      this.pS.listId(id).subscribe({
        next: (data) => {
          this.resultado = data;
          this.noEncontrado = false;
          this.cdr.detectChanges();
        },
        error: () => {
          this.resultado = null;
          this.noEncontrado = true;
          this.cdr.detectChanges();
        },
      });
    }
  }
}
