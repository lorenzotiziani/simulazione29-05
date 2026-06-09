import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { ConsegneService } from '../../services/consegne.service';
import { Consegna } from '../../entities/Consegna';

@Component({
  selector: 'app-consegne-details',
  standalone: false,
  templateUrl: './consegne-details.component.html',
  styleUrl: './consegne-details.component.css',
})
export class ConsegneDetailsComponent implements OnInit {

  consegna: Consegna | null = null;
  loading = true;
  errore = false;

  /* ---- edit mode (updateConsegna) ---- */
  isEdit = false;
  editModel: { dataRitiro: string; dataConsegna: string | null } = {
    dataRitiro: '',
    dataConsegna: null
  };
  erroreDate: string | null = null;

  /* ---- modale CONSEGNATA (updateStato) ---- */
  dataConsegnataInput = '';
  erroreModaleConsegnata: string | null = null;
  private modalConsegnata?: bootstrap.Modal;
  @ViewChild('consegnataModal') consegnataModalRef!: ElementRef;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private consegneService: ConsegneService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) { this.errore = true; this.loading = false; return; }
    this.loadConsegna(id);
  }

  /* =======================
     LOAD
  ======================= */
  loadConsegna(id: number): void {
    this.consegneService.getById(id).subscribe({
      next: (res: any) => {
        this.consegna = res.data ?? res;
        this.syncEditModel();
        this.loading = false;
      },
      error: () => { this.errore = true; this.loading = false; }
    });
  }

  private syncEditModel(): void {
    if (!this.consegna) return;
    this.editModel = {
      dataRitiro:   this.toDateInput(this.consegna.dataRitiro),
      dataConsegna: this.consegna.dataConsegna
        ? this.toDateInput(this.consegna.dataConsegna)
        : null
    };
  }

  /* =======================
     NAV BACK
  ======================= */
  tornaIndietro(): void {
    window.history.length > 1
      ? window.history.back()
      : this.router.navigate(['/consegne']);
  }

  /* =======================
     EDIT MODE — updateConsegna
     Payload: { dataRitiro?, dataConsegna?, clienteId? }
  ======================= */
  abilitaModifica(): void {
    this.syncEditModel();
    this.erroreDate = null;
    this.isEdit = true;
  }

  annullaModifica(): void {
    this.isEdit = false;
    this.erroreDate = null;
  }

  salva(): void {
    if (!this.consegna?.id) return;

    // Validazione frontend coerente con lo schema backend
    if (this.editModel.dataRitiro && this.editModel.dataConsegna) {
      if (new Date(this.editModel.dataConsegna) < new Date(this.editModel.dataRitiro)) {
        this.erroreDate = 'La data di consegna non può essere precedente alla data di ritiro.';
        return;
      }
    }
    this.erroreDate = null;

    const payload: any = {};
    if (this.editModel.dataRitiro)   payload.dataRitiro   = this.editModel.dataRitiro;
    if (this.editModel.dataConsegna) payload.dataConsegna = this.editModel.dataConsegna;

    this.consegneService.update(this.consegna.id, payload).subscribe({
      next: () => {
        this.consegna = {
          ...this.consegna!,
          dataRitiro:   payload.dataRitiro   ?? this.consegna!.dataRitiro,
          dataConsegna: payload.dataConsegna ?? this.consegna!.dataConsegna,
        };
        this.isEdit = false;
      },
      error: err => console.error(err)
    });
  }

  /* =======================
     CAMBIA STATO — updateStato
     Per tutti gli stati tranne CONSEGNATA
  ======================= */
  cambiaStato(nuovoStato: string): void {
    if (!this.consegna?.id) return;

    this.consegneService.changeStatus(this.consegna.id, { stato: nuovoStato }).subscribe({
      next: () => {
        if (this.consegna) this.consegna.stato = nuovoStato as any;
      },
      error: err => console.error(err)
    });
  }

  /* =======================
     MODALE CONSEGNATA
     updateStato richiede dataConsegna obbligatoria
  ======================= */
  apriModaleConsegnata(): void {
    this.dataConsegnataInput = this.toDateInput(new Date().toISOString());
    this.erroreModaleConsegnata = null;
    this.modalConsegnata = new bootstrap.Modal(this.consegnataModalRef.nativeElement);
    this.modalConsegnata.show();
  }

  chiudiModaleConsegnata(): void {
    this.modalConsegnata?.hide();
  }

  confermaCambioConsegnata(): void {
    if (!this.consegna?.id) return;

    if (!this.dataConsegnataInput) {
      this.erroreModaleConsegnata = 'La data di consegna è obbligatoria.';
      return;
    }
    this.erroreModaleConsegnata = null;

    const payload = {
      stato: 'CONSEGNATA',
      dataConsegna: this.dataConsegnataInput   // già YYYY-MM-DD dal type="date"
    };

    this.consegneService.changeStatus(this.consegna.id, payload).subscribe({
      next: () => {
        if (this.consegna) {
          this.consegna.stato = 'CONSEGNATA' as any;
          this.consegna.dataConsegna = this.dataConsegnataInput;
        }
        this.chiudiModaleConsegnata();
      },
      error: err => console.error(err)
    });
  }

  /* =======================
     DELETE
  ======================= */
  elimina(): void {
    if (!this.consegna?.id) return;
    if (!confirm('Sei sicuro di voler eliminare questa consegna?')) return;

    this.consegneService.delete(this.consegna.id).subscribe({
      next: () => this.router.navigate(['/consegne']),
      error: err => console.error(err)
    });
  }

  /* =======================
     HELPERS UI
  ======================= */
  badgeStato(stato: string): string {
    const map: Record<string, string> = {
      DA_RITIRARE:  'bg-secondary',
      IN_DEPOSITO:  'bg-danger',
      IN_CONSEGNA:  'bg-success',
      CONSEGNATA:   'bg-primary',
      IN_GIACENZA:  'bg-warning text-dark',
    };
    return map[stato] ?? 'bg-secondary';
  }

  labelStato(stato: string): string {
    const map: Record<string, string> = {
      DA_RITIRARE:  'Da ritirare',
      IN_DEPOSITO:  'In deposito',
      IN_CONSEGNA:  'In consegna',
      CONSEGNATA:   'Consegnata',
      IN_GIACENZA:  'In giacenza',
    };
    return map[stato] ?? stato;
  }

  /** Converte qualsiasi stringa ISO/data in YYYY-MM-DD per input[type=date] */
  private toDateInput(date: string | null | undefined): string {
    if (!date) return '';
    return new Date(date).toISOString().split('T')[0];
  }
}