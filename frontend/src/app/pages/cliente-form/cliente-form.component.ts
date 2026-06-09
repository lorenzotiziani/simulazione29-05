import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientiService } from '../../services/clienti.service';

@Component({
  selector: 'app-cliente-form',
  standalone: false,
  templateUrl: './cliente-form.component.html',
  styleUrl: './cliente-form.component.css'
})
export class ClienteFormComponent implements OnInit {

  id?: number;

  loading = false;
  salvataggioInCorso = false;

  cliente = {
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
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      return;
    }

    this.id = Number(id);

    this.loading = true;

    this.clientiService.getById(this.id)
      .subscribe({
        next: (res: any) => {

          this.cliente = res.data ?? res;

          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.loading = false;
        }
      });
  }

  salva(): void {

    this.salvataggioInCorso = true;

    if (this.id) {

      this.clientiService.update(this.id, this.cliente as any)
        .subscribe({
          next: () => {
            this.router.navigate(['/clienti', this.id]);
          },
          error: (err) => {
            console.error(err);
            this.salvataggioInCorso = false;
          }
        });

      return;
    }

    this.clientiService.add(this.cliente as any)
      .subscribe({
        next: () => {
          this.router.navigate(['/clienti']);
        },
        error: (err) => {
          console.error(err);
          this.salvataggioInCorso = false;
        }
      });
  }

  annulla(): void {

    if (this.id) {
      this.router.navigate(['/clienti', this.id]);
      return;
    }

    this.router.navigate(['/clienti']);
  }
}