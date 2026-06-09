import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  
  protected authService = inject(AuthService);
  isLoggedIn$ = this.authService.isAuthenticated$;
  menuOpen = false;

  logout() {
    this.authService.logout().subscribe({
      complete: () => console.log('Logout completato')
    });
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}