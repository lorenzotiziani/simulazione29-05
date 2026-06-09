import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ClientiService } from '../../services/clienti.service';
import { Cliente } from '../../entities/Cliente';

@Component({
  selector: 'app-clienti',
  standalone: false,
  templateUrl: './clienti.component.html',
  styleUrl: './clienti.component.css'
})
export class ClientiComponent implements OnInit {

  clienti: Cliente[] = [];
  clientiFiltrati: Cliente[] = [];

  ricerca = '';

  nuovoCliente = {
    nominativo: '',
    via: '',
    comune: '',
    provincia: '',
    telefono: '',
    email: '',
    note: ''
  };

  constructor(
    private clientiService: ClientiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.caricaClienti();
  }

  caricaClienti(): void {

    this.clientiService.getAll().subscribe({
      next: (res: any) => {

        this.clienti = res.data ?? [];
        this.clientiFiltrati = [...this.clienti];

      },
      error: (err) => {
        console.error('Errore caricamento clienti', err);
      }
    });
  }

  filtra(): void {

    const testo = this.ricerca.toLowerCase().trim();

    if (!testo) {
      this.clientiFiltrati = [...this.clienti];
      return;
    }

    this.clientiFiltrati = this.clienti.filter(cliente =>
      cliente.nominativo?.toLowerCase().includes(testo) ||
      cliente.email?.toLowerCase().includes(testo) ||
      cliente.telefono?.toLowerCase().includes(testo) ||
      cliente.comune?.toLowerCase().includes(testo)
    );
  }

  dettaglio(id: string | undefined): void {
    if (id !== undefined) {
      this.router.navigate(['/clienti', Number(id)]);
    }
  }

  /* =========================
     MODALE
  ========================= */

  apriModale(): void {
    const modal = document.getElementById('clienteModal');
    if (modal) {
      modal.style.display = 'block';
      modal.classList.add('show');
    }
  }

  chiudiModale(): void {
    const modal = document.getElementById('clienteModal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('show');
    }
  }

  salvaCliente(): void {

    this.clientiService.add(this.nuovoCliente)
      .subscribe({
        next: () => {

          this.chiudiModale();
          this.resetForm();
          this.caricaClienti();

        },
        error: (err) => {
          console.error('Errore creazione cliente', err);
        }
      });
  }

  resetForm(): void {
    this.nuovoCliente = {
      nominativo: '',
      via: '',
      comune: '',
      provincia: '',
      telefono: '',
      email: '',
      note: ''
    };
  }
}