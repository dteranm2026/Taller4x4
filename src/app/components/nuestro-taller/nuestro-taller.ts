import { Component } from '@angular/core';
import { FORTALEZAS, FOTOS_TALLER } from '../../data/taller';

@Component({
  selector: 'app-nuestro-taller',
  templateUrl: './nuestro-taller.html',
  styleUrl: './nuestro-taller.scss',
})
export class NuestroTaller {
  protected readonly fotos = FOTOS_TALLER;
  protected readonly fortalezas = FORTALEZAS;
  protected readonly huecos = [1, 2, 3];
}
