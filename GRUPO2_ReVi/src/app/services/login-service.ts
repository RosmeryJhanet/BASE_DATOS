import { isPlatformBrowser } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Inject, Injectable, PLATFORM_ID } from "@angular/core";
import { JwtRequestDTO } from "../models/JwtRequestDTO";
import { JwtHelperService } from '@auth0/angular-jwt';
import { environment } from "../../environments/environment.development";

const base_url = environment.base;

@Injectable({
  providedIn: 'root',
})
export class LoginService {

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }


  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }


  login(request: JwtRequestDTO) {
    return this.http.post(`${base_url}/api/auth/login`, request);
  }
  verificar() {
    if (!this.isBrowser()) return false;
    let token = sessionStorage.getItem('token');
    return token != null;
  }

  showRole() {
    if (!this.isBrowser()) return null;
    let token = sessionStorage.getItem('token');
    if (!token) return null;
    const helper = new JwtHelperService();
    const decodedToken = helper.decodeToken(token);

    return decodedToken?.roles || null;
  }

  private rolesComoArray(): string[] {
    const role = this.showRole();
    if (!role) return [];
    if (Array.isArray(role)) return role;
    return String(role).split(',').map((r) => r.trim()).filter(Boolean);
  }

  tieneRol(nombre: string): boolean {
    return this.rolesComoArray().includes(nombre);
  }

  getInfoUsuario(): { email: string; rol: string } | null {
    if (!this.isBrowser()) return null;
    const token = sessionStorage.getItem('token');
    if (!token) return null;
    const helper = new JwtHelperService();
    const decoded = helper.decodeToken(token);
    if (!decoded) return null;
    return {
      email: decoded.sub || decoded.email || '',
      rol: this.rolesComoArray()[0] || '',
    };
  }

  cargarUsuarios() {
    return this.http.get<any[]>(`${base_url}/api/usuario/usuarios/listar`);
  }

  getPerfilUsuario(): any | null {
    if (!this.isBrowser()) return null;
    const stored = sessionStorage.getItem('usuario');
    return stored ? JSON.parse(stored) : null;
  }

}