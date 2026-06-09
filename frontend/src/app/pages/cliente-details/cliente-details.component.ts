import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientiService } from '../../services/clienti.service';

@Component({
  selector: 'app-cliente-details',
  standalone: false,
  templateUrl: './cliente-details.component.html',
  styleUrl: './cliente-details.component.css'
})
export class ClienteDetailsComponent implements OnInit {

  cliente: any = null;

  loading = true;
  errore = false;

  constructor(
    private clientiService: ClientiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (!id) {
      this.errore = true;
      this.loading = false;
      return;
    }

    this.clientiService.getById(id)
      .subscribe({
        next: (res: any) => {

          // Gestisce sia {data:{...}} che {...}
          this.cliente = res.data ?? res;

          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.errore = true;
          this.loading = false;
        }
      });
  }

  modifica(): void {
    this.router.navigate([
      '/clienti',
      this.cliente.id,
      'modifica'
    ]);
  }

  elimina(): void {

    const conferma = confirm(
      `Eliminare il cliente "${this.cliente.nominativo}"?`
    );

    if (!conferma) {
      return;
    }

    this.clientiService.delete(this.cliente.id)
      .subscribe({
        next: () => {
          this.router.navigate(['/clienti']);
        },
        error: (err) => {
          console.error(err);
          alert('Errore durante l\'eliminazione');
        }
      });
  }

  tornaAllaLista(): void {
    this.router.navigate(['/clienti']);
  }
}