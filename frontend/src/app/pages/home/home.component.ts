import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { StatisticheService } from '../../services/statistiche.service';
import { Consegna } from '../../entities/Consegna';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  filtri = {
    dal: new Date(new Date().getFullYear(), 0, 1)
      .toISOString()
      .split('T')[0],

    al: new Date()
      .toISOString()
      .split('T')[0],

    stato: ''
  };

  consegne: Consegna[] = [];

  numeroConsegne = 0;
  tempoMedioConsegnaOre: number | null = null;

  cardStati: Record<string, number> = {
    DA_RITIRARE: 0,
    IN_CONSEGNA: 0,
    CONSEGNATA: 0
  };

  constructor(
    private statisticheService: StatisticheService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
  
    this.route.queryParams.subscribe(params => {
  
      const saved = localStorage.getItem('filtriHome');
  
      const filtriDaStorage = saved ? JSON.parse(saved) : null;
  
      this.filtri = {
        dal: params['dal'] || filtriDaStorage?.dal || this.filtri.dal,
        al: params['al'] || filtriDaStorage?.al || this.filtri.al,
        stato: params['stato'] || filtriDaStorage?.stato || ''
      };
  
      this.caricaDashboard();
    });
  }

  applicaFiltri(): void {
  
    localStorage.setItem('filtriHome', JSON.stringify(this.filtri));
  
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: this.filtri,
      replaceUrl: true
    });
  }

  caricaDashboard(): void {

    this.statisticheService.statistiche(this.filtri)
      .subscribe({
        next: (res: any) => {

          this.consegne = res.consegne ?? [];

          this.numeroConsegne = res.numeroConsegne ?? 0;
          this.tempoMedioConsegnaOre = res.tempoMedioConsegnaOre;

          this.cardStati = {
            DA_RITIRARE: 0,
            IN_CONSEGNA: 0,
            CONSEGNATA: 0
          };

          this.consegne.forEach(c => {

            if (!this.cardStati[c.stato]) {
              this.cardStati[c.stato] = 0;
            }

            this.cardStati[c.stato]++;
          });
        },
        error: (err) => {
          console.error('Errore caricamento dashboard', err);
        }
      });
  }

  vaiADettaglio(id: number): void {
    this.router.navigate(['/consegne', id]);
  }
}