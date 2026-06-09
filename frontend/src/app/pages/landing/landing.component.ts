import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TrackingService } from '../../services/tracking.service';
import { TrackingResponse } from '../../entities/Tracking';


@Component({
  selector: 'app-landing',
  standalone: false,
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css',
})
export class LandingComponent {

  trackingForm: FormGroup;
    isLoading = false;
    errorMessage = '';
    trackingResult: TrackingResponse | null = null;   // Qui salviamo i dati ricevuti
  
    private fb = inject(FormBuilder);
    private trackingService = inject(TrackingService);
  
    constructor() {
      this.trackingForm = this.fb.group({
        chiaveConsegna: ['', [Validators.required, Validators.minLength(1)]],
        dataRitiro: ['', [Validators.required, this.dateFormatValidator]]
      });
    }
  
    private dateFormatValidator(control: any) {
      const value = control.value;
      if (!value) return null;
      const regex = /^\d{4}-\d{2}-\d{2}$/;
      if (!regex.test(value)) return { dateFormat: true };
      const date = new Date(value);
      if (isNaN(date.getTime())) return { dateFormat: true };
      return null;
    }
  
    onSubmit() {
      if (this.trackingForm.invalid) {
        Object.keys(this.trackingForm.controls).forEach(key => {
          this.trackingForm.get(key)?.markAsTouched();
        });
        return;
      }
  
      this.isLoading = true;
      this.errorMessage = '';
      this.trackingResult = null;   // Reset del risultato precedente
  
      const formValue = this.trackingForm.value;
      const request = {
        chiaveConsegna: formValue.chiaveConsegna.trim(),
        dataRitiro: formValue.dataRitiro
      };
  
      this.trackingService.tracking(request).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.trackingResult = response;   // Salva la risposta
          // Non navighiamo più, restiamo sulla pagina per mostrare il risultato
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Errore tracking:', err);
          this.errorMessage = 'Errore durante la ricerca. Verifica i dati o riprova più tardi.';
        }
      });
    }

    getStatoLabel(stato: string): string {
      const map: Record<string, string> = {
        'DA_RITIRARE': 'Da ritirare',
        'IN_TRANSITO': 'In transito',
        'CONSEGNATO': 'Consegnato',
        // aggiungi altri se necessario
      };
      return map[stato] || stato;
    }
    
    getStatoClass(stato: string): string {
      const map: Record<string, string> = {
        'DA_RITIRARE': 'bg-warning text-dark',
        'IN_TRANSITO': 'bg-info text-white',
        'CONSEGNATO': 'bg-success text-white',
      };
      return map[stato] || 'bg-secondary text-white';
    }
}
