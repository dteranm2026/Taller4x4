import { Component } from '@angular/core';
import { SERVICIOS } from '../../data/taller';

@Component({
  selector: 'app-servicios',
  templateUrl: './servicios.html',
  styleUrl: './servicios.scss',
})
export class Servicios {
  protected readonly mecanica = SERVICIOS.filter(s => s.tipo === 'mecanica');
  protected readonly offroad = SERVICIOS.filter(s => s.tipo === 'offroad');
}
