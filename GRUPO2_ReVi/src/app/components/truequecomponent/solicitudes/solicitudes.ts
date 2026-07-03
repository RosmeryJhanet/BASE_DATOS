import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MisSolicitudes } from '../mis-solicitudes/mis-solicitudes';
import { Recibidas } from '../recibidas/recibidas';

@Component({
  selector: 'app-solicitudes',
  imports: [MatIconModule, MatTabsModule, MisSolicitudes, Recibidas],
  templateUrl: './solicitudes.html',
  styleUrl: './solicitudes.css',
})
export class Solicitudes {}
