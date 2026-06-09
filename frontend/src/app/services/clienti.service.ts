import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Cliente } from '../entities/Cliente';
import { environment } from '../../envirorments/envirorment.prod';

@Injectable({
  providedIn: 'root'
})
export class ClientiService {
  private readonly API_URL = environment.apiUrl;;

  private http = inject(HttpClient);
  private router = inject(Router);

  getAll() {
    return this.http.get(`${this.API_URL}/clienti`);
  }

  getById(id: number) {
    return this.http.get(`${this.API_URL}/clienti/${id}`);
  }

  add(cliente: Cliente) {
    return this.http.post(`${this.API_URL}/clienti`, cliente);
  }

  update(id: number, cliente: Cliente) {
    return this.http.put(`${this.API_URL}/clienti/${id}`, cliente);
  }

  delete(id: number) {
    return this.http.delete(`${this.API_URL}/clienti/${id}`);
  }
}