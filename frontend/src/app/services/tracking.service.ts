import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tracking, TrackingResponse } from '../entities/Tracking';
import { environment } from '../../envirorments/envirorment.prod';

@Injectable({
  providedIn: 'root'
})
export class TrackingService {
  private readonly API_URL = environment.apiUrl;;

  private http = inject(HttpClient);

  tracking(trackingData: Tracking): Observable<TrackingResponse> {
    return this.http.post<TrackingResponse>(`${this.API_URL}/tracking`, trackingData);
  }
}