import { Component } from '@angular/core';
import { SERVICIOS } from '../../data/taller';

@Component({
  selector: 'app-servicios',
  templateUrl: './servicios.html',
  styleUrl: './servicios.scss',
})
export class Servicios {
  protected readonly servicios = SERVICIOS;
}
