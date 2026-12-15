import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { TALLER } from '../../data/taller';

@Component({
  selector: 'app-ubicacion',
  templateUrl: './ubicacion.html',
  styleUrl: './ubicacion.scss',
})
export class Ubicacion {
  protected readonly taller = TALLER;
  private readonly q = encodeURIComponent(TALLER.mapaQuery);
  protected readonly mapa = inject(DomSanitizer).bypassSecurityTrustResourceUrl(`https://maps.google.com/maps?q=${this.q}&z=15&output=embed`);
  protected readonly gmaps = `https://www.google.com/maps/search/?api=1&query=${this.q}`;
  protected readonly waze = `https://waze.com/ul?q=${this.q}`;
}
