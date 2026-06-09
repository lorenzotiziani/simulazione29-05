import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';
import { Statistiche } from '../entities/Statistiche';

@Injectable({
  providedIn: 'root'
})
export class StatisticheService {
  private readonly API_URL = 'http://localhost:3000/api';

  protected http = inject(HttpClient);
  protected router = inject(Router);

  statistiche(filtri: Statistiche) {
  
      let params = new HttpParams()
        .set('dal', filtri.dal)
        .set('al', filtri.al);
  
      if (filtri.stato) {
        params = params.set('stato', filtri.stato);
      }
  
      return this.http.get(`${this.API_URL}/statistiche`, { params });
    }
}