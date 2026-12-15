import { Component, HostListener, signal } from '@angular/core';
import { MediaDunas, PROYECTO_DUNAS } from '../../data/taller';

@Component({
  selector: 'app-galeria-dunas',
  templateUrl: './galeria-dunas.html',
  styleUrl: './galeria-dunas.scss',
})
export class GaleriaDunas {
  protected readonly proyecto = PROYECTO_DUNAS;
  protected readonly fotos = PROYECTO_DUNAS.media.filter(m => m.tipo === 'foto');
  protected readonly videos = PROYECTO_DUNAS.media.filter(m => m.tipo === 'video');
  protected readonly seleccion = signal<MediaDunas | null>(null);

  protected abrir(m: MediaDunas) { this.seleccion.set(m); }
  @HostListener('document:keydown.escape') protected cerrar() { this.seleccion.set(null); }
}
