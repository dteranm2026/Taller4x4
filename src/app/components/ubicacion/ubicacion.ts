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
  private readonly ll = `${TALLER.ubicacion.lat},${TALLER.ubicacion.lng}`;
  protected readonly mapa = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    `https://maps.google.com/maps?q=${this.ll}&z=${TALLER.ubicacion.zoom}&hl=es&output=embed`);
  protected readonly gmaps = `https://www.google.com/maps?q=${this.ll}&z=${TALLER.ubicacion.zoom}&hl=es`;
  protected readonly waze = `https://waze.com/ul?ll=${this.ll}&navigate=yes`;
}
