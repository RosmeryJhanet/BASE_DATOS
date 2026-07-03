import { Component, OnInit, AfterViewInit, ChangeDetectorRef, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductDTO } from '../../../models/productDTO';
import { Category } from '../../../models/category';
import { Productservice } from '../../../services/productservice';
import { CategoryService } from '../../../services/categoryservice';

@Component({
  selector: 'app-product-insert',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatSelectModule,
    RouterLink,
    CommonModule,
  ],
  templateUrl: './product-insert.html',
  styleUrl: './product-insert.css',
})
export class ProductInsert implements OnInit, AfterViewInit {
  @Input() enTab = false;
  @Output() registrado = new EventEmitter<void>();

  form: FormGroup = new FormGroup({});
  p: ProductDTO = new ProductDTO();
  listaCategorias: Category[] = [];
  imagenes: string[] = [];

  estadosConservacion: string[] = ['Excelente', 'Bueno', 'Regular', 'Malo'];

  constructor(
    private pS: Productservice,
    private cS: CategoryService,
    private router: Router,
    private formBuilder: FormBuilder,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', Validators.required],
      conservationStatus: ['', Validators.required],
      category: ['', Validators.required],
    });
  }

  ngAfterViewInit(): void {
    this.cS.list().subscribe({
      next: (data) => {
        this.listaCategorias = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar categorías:', err);
        this.snackBar.open('No se pudo cargar la lista de categorías', 'Cerrar', { duration: 3000 });
      },
    });
  }

  onImagenesSeleccionadas(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const lecturas = Array.from(input.files).map((archivo) => this.leerComoBase64(archivo));
    Promise.all(lecturas).then((resultados) => {
      this.imagenes.push(...resultados);
      this.cdr.detectChanges();
    });
    input.value = '';
  }

  quitarImagen(index: number) {
    this.imagenes.splice(index, 1);
  }

  private leerComoBase64(archivo: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(archivo);
    });
  }

  listaUrl(): string {
    return this.router.url.startsWith('/trueques') ? '/trueques/productos' : '/productos/listar';
  }

  aceptar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.p.nameProduct = this.form.value.name;
    this.p.descriptionProduct = this.form.value.description;
    this.p.conservationStatus = this.form.value.conservationStatus;
    this.p.idCategory = Number(this.form.value.category);
    this.p.images = this.imagenes;

    this.pS.insert(this.p).subscribe({
      next: () => {
        this.snackBar.open('Producto registrado correctamente', 'Cerrar', { duration: 3000 });
        if (this.enTab) {
          this.p = new ProductDTO();
          this.imagenes = [];
          this.form.reset();
          this.registrado.emit();
        } else {
          this.router.navigate([this.listaUrl()]);
        }
      },
      error: (err) => {
        this.snackBar.open(err.error ?? 'No se pudo registrar el producto', 'Cerrar', { duration: 3000 });
      },
    });
  }
}
