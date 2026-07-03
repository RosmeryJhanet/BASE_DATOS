import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { PublicationDTO } from '../models/publicationDTO';
import { PublicationExplore } from '../models/publicationExplore';

const base_url = environment.base;
@Injectable({
  providedIn: 'root',
})
export class Publicationservice {
  private url = `${base_url}/api/publicacion`;
  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<PublicationDTO[]>(`${this.url}/publicacion/listar`);
  }

  explorar(categoryId?: number, search?: string) {
    let params = '';
    const partes: string[] = [];
    if (categoryId) partes.push(`categoryId=${categoryId}`);
    if (search) partes.push(`search=${encodeURIComponent(search)}`);
    if (partes.length) params = `?${partes.join('&')}`;
    return this.http.get<PublicationExplore[]>(`${this.url}/explorar${params}`);
  }

  registrar(p: PublicationDTO) {
    return this.http.post<PublicationDTO>(`${this.url}/publication/registrar`, p);
  }

  eliminar(id: number) {
    return this.http.delete(`${this.url}/${id}`, { responseType: 'text' });
  }
}
