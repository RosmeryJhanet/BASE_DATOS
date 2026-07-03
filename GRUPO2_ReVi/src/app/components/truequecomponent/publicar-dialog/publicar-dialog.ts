import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';

export interface PublicarDialogData {
  nombreProducto: string;
}

@Component({
  selector: 'app-publicar-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
    CommonModule,
  ],
  templateUrl: './publicar-dialog.html',
  styleUrl: './publicar-dialog.css',
})
export class PublicarDialogComponent {
  form: FormGroup;
  tipos: string[] = ['Trueque', 'Intercambio'];

  constructor(
    private dialogRef: MatDialogRef<PublicarDialogComponent>,
    private formBuilder: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: PublicarDialogData,
  ) {
    this.form = this.formBuilder.group({
      namePublication: [`Cambio ${data.nombreProducto}`, Validators.required],
      typePublication: ['Trueque', Validators.required],
    });
  }

  cancelar() {
    this.dialogRef.close(null);
  }

  publicar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.form.value);
  }
}
