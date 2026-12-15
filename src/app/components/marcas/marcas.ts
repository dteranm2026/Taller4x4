import { Component } from '@angular/core';
import { MARCAS_REPUESTOS, MARCAS_VEHICULO } from '../../data/taller';

@Component({
  selector: 'app-marcas',
  templateUrl: './marcas.html',
  styleUrl: './marcas.scss',
})
export class Marcas {
  protected readonly vehiculos = MARCAS_VEHICULO;
  protected readonly repuestos = MARCAS_REPUESTOS;
}
