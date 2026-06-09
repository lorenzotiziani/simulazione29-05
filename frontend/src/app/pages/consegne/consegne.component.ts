import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { ConsegneService } from '../../services/consegne.service';
import { Consegna } from '../../entities/Consegna';
import { Cliente } from '../../entities/Cliente';
import { ClientiService } from '../../services/clienti.service';

@Component({
  selector: 'app-consegne',
  standalone: false,
  templateUrl: './consegne.component.html',
  styleUrl: './consegne.component.css'
})
export class ConsegneComponent implements OnInit {

  consegne: Consegna[] = [];
  clienti: Cliente[] = [];

  /* ---- filtri lista ---- */
  filtri = {
    clienteId: null as number | null,
    stato: ''
  };

  /* ---- autocomplete filtro ---- */
  ricercaNominativo = '';
  suggerimentiVisibili: Cliente[] = [];
  clienteSelezionatoFiltro: Cliente | null = null;

  /* ---- autocomplete modale ---- */
  ricercaModale = '';
  suggerimentiModale: Cliente[] = [];
  clienteSelezionatoModale: Cliente | null = null;

  /* ---- nuova consegna ---- */
  nuovaConsegna = {
    clienteId: null as number | null,
    stato: 'DA_RITIRARE',
    dataRitiro: ''
  };

  private modal?: bootstrap.Modal;
  @ViewChild('consegnaModal') modalRef!: ElementRef;

  constructor(
    private consegneService: ConsegneService,
    private clientiService: ClientiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.caricaClienti();
    this.caricaConsegne();
  }

  /* =======================
     CARICAMENTO DATI
  ======================= */
  caricaClienti(): void {
    this.clientiService.getAll().subscribe({
      next: (res: any) => { this.clienti = res.data ?? res; },
      error: err => console.error(err)
    });
  }

  caricaConsegne(): void {
    this.consegneService.getByFilters(this.buildQuery()).subscribe({
      next: (res: any) => { this.consegne = res.data ?? res; },
      error: err => console.error(err)
    });
  }

  buildQuery(): any {
    const query: any = {};
    if (this.filtri.clienteId) query.clienteId = this.filtri.clienteId;
    if (this.filtri.stato)     query.stato      = this.filtri.stato;
    return query;
  }

  applicaFiltri(): void {
    this.caricaConsegne();
  }

  /* =======================
     AUTOCOMPLETE — FILTRI
  ======================= */
  onRicercaInput(): void {
    // Se l'utente modifica il testo dopo aver scelto, resetta la selezione
    if (this.clienteSelezionatoFiltro &&
        this.ricercaNominativo !== this.clienteSelezionatoFiltro.nominativo) {
      this.clienteSelezionatoFiltro = null;
      this.filtri.clienteId = null;
    }

    const termine = this.ricercaNominativo.trim().toLowerCase();
    if (!termine) {
      this.suggerimentiVisibili = [];
      return;
    }

    this.suggerimentiVisibili = this.clienti
      .filter(c => c.nominativo?.toLowerCase().includes(termine))
      .slice(0, 8);
  }

  selezionaClienteFiltro(cliente: Cliente): void {
    this.clienteSelezionatoFiltro = cliente;
    this.filtri.clienteId = Number(cliente.id!);
    this.ricercaNominativo = cliente.nominativo ?? '';
    this.suggerimentiVisibili = [];
    this.caricaConsegne();
  }

  chiudiSuggerimenti(): void {
    // Timeout per permettere il click sul suggerimento prima di chiudere
    setTimeout(() => { this.suggerimentiVisibili = []; }, 150);
  }

  pulisciFiltroCliente(): void {
    this.clienteSelezionatoFiltro = null;
    this.filtri.clienteId = null;
    this.ricercaNominativo = '';
    this.suggerimentiVisibili = [];
    this.caricaConsegne();
  }

  /* =======================
     AUTOCOMPLETE — MODALE
  ======================= */
  onRicercaModaleInput(): void {
    if (this.clienteSelezionatoModale &&
        this.ricercaModale !== this.clienteSelezionatoModale.nominativo) {
      this.clienteSelezionatoModale = null;
      this.nuovaConsegna.clienteId = null;
    }

    const termine = this.ricercaModale.trim().toLowerCase();
    if (!termine) {
      this.suggerimentiModale = [];
      return;
    }

    this.suggerimentiModale = this.clienti
      .filter(c => c.nominativo?.toLowerCase().includes(termine))
      .slice(0, 8);
  }

  selezionaClienteModale(cliente: Cliente): void {
    this.clienteSelezionatoModale = cliente;
    this.nuovaConsegna.clienteId = Number(cliente.id!);
    this.ricercaModale = cliente.nominativo ?? '';
    this.suggerimentiModale = [];
  }

  chiudiSuggerimentiModale(): void {
    setTimeout(() => { this.suggerimentiModale = []; }, 150);
  }

  /* =======================
     HELPER — nominativo in lista
  ======================= */
  getNominativo(clienteId?: number | null): string {
    if (!clienteId) return '—';
    return this.clienti.find(c => Number(c.id) === clienteId)?.nominativo ?? `ID ${clienteId}`;
  }

  /* =======================
     DETTAGLIO
  ======================= */
  dettaglio(id: number): void {
    this.router.navigate(['/consegne', id]);
  }

  /* =======================
     MODALE
  ======================= */
  apriModale(): void {
    if (!this.modalRef) return;
    this.modal = new bootstrap.Modal(this.modalRef.nativeElement);
    this.modal.show();
  }

  chiudiModale(): void {
    this.modal?.hide();
  }

  salva(): void {
    if (!this.nuovaConsegna.clienteId) return;

    const payload = {
      ...this.nuovaConsegna,
      dataRitiro: this.formatDate(this.nuovaConsegna.dataRitiro)
    };

    this.consegneService.create(payload as any).subscribe({
      next: () => {
        this.chiudiModale();
        this.caricaConsegne();
        this.reset();
      },
      error: err => console.error(err)
    });
  }

  reset(): void {
    this.nuovaConsegna = { clienteId: null, stato: 'DA_RITIRARE', dataRitiro: '' };
    this.ricercaModale = '';
    this.clienteSelezionatoModale = null;
    this.suggerimentiModale = [];
  }

  private formatDate(date: string): string {
    if (!date) return '';
    return new Date(date).toISOString().split('T')[0];
  }
}