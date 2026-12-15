import { Component } from '@angular/core';
import { DESTACADOS, TALLER } from '../../data/taller';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly taller = TALLER;
  protected readonly destacados = DESTACADOS;
}
