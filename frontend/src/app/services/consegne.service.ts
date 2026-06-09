import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Cliente } from '../entities/Cliente';
import { Consegna } from '../entities/Consegna';

@Injectable({
  providedIn: 'root'
})
export class ConsegneService {
  private readonly API_URL = 'http://localhost:3000/api/';
  
  private http = inject(HttpClient);
  private router = inject(Router);
  
  getAll() {
    return this.http.get(`${this.API_URL}/consegne`);
  }

  getById(id: number) {
    return this.http.get(`${this.API_URL}/consegne/${id}`);
  }

  getByFilters(filters: any) {
    return this.http.get(`${this.API_URL}/consegne/filtro`, { params: filters });
  }

  getByClienteId(clienteId: number) {
    return this.http.get(`${this.API_URL}/consegne/cliente/${clienteId}`);
  }

  create(consegna: Consegna) {
    return this.http.post(`${this.API_URL}/consegne`, consegna);
  }

  update(id: number, consegna: Partial<Consegna>) {
    return this.http.put(`${this.API_URL}consegne/${id}`, consegna);
  }
  
  changeStatus(id: number, payload: { stato: string; dataConsegna?: string | null }) {
    return this.http.put(`${this.API_URL}consegne/${id}/stato`, payload);
  }

  delete(id: number) {
    return this.http.delete(`${this.API_URL}/consegne/${id}`);
  }
}