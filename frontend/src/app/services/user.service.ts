import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../envirorments/envirorment.prod';


@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly API_URL = environment.apiUrl;;
  private http = inject(HttpClient);
  private router = inject(Router);

  changePassword(currentPassword: string, newPassword: string) {
    this.http.put(`${this.API_URL}/user/change-password`, { currentPassword, newPassword }).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  deleteAccount() {
    this.http.delete(`${this.API_URL}/user/deleteAccount`).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}