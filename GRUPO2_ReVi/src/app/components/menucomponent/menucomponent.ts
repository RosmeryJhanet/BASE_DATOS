import { Component, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatBadgeModule } from '@angular/material/badge';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { LoginService } from '../../services/login-service';
import { Notificationservice } from '../../services/notificationservice';


@Component({
  selector: 'app-menucomponent',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, MatDividerModule, MatBadgeModule, RouterLink],
  templateUrl: './menucomponent.html',
  styleUrl: './menucomponent.css',
})
export class Menucomponent implements OnInit {
  role: any = '';
  perfil: any = null;
  mostrarPerfil = false;
  noLeidas = 0;

  constructor(
    private loginService: LoginService,
    private notificationService: Notificationservice,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.actualizarNoLeidas();
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      this.actualizarNoLeidas();
    });
  }

  actualizarNoLeidas() {
    if (!this.loginService.verificar()) {
      this.noLeidas = 0;
      return;
    }
    this.notificationService.misNotificaciones().subscribe({
      next: (data) => setTimeout(() => (this.noLeidas = data.filter((n) => !n.read).length)),
      error: () => setTimeout(() => (this.noLeidas = 0)),
    });
  }

  estaLogueado(): boolean {
    this.role = this.loginService.showRole();
    this.perfil = this.loginService.getPerfilUsuario();
    return this.loginService.verificar();
  }

  togglePerfil() {
    this.mostrarPerfil = !this.mostrarPerfil;
  }

  cerrarDropdown() {
    this.mostrarPerfil = false;
  }

  isAdmin(): boolean {
    return this.loginService.tieneRol('ADMIN');
  }

  isTruequero(): boolean {
    return this.loginService.tieneRol('TRUEQUERO');
  }

  isRecolector(): boolean {
    return this.loginService.tieneRol('RECOLECTOR');
  }

  cerrarSesion() {
    sessionStorage.clear();
    this.router.navigate(['/homes']);
  }
}
