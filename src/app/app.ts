import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Marcas } from './components/marcas/marcas';
import { Servicios } from './components/servicios/servicios';
import { Experiencia } from './components/experiencia/experiencia';
import { NuestroTaller } from './components/nuestro-taller/nuestro-taller';
import { Opiniones } from './components/opiniones/opiniones';
import { Cotizacion } from './components/cotizacion/cotizacion';
import { Ubicacion } from './components/ubicacion/ubicacion';
import { CtaFinal } from './components/cta-final/cta-final';
import { GaleriaDunas } from './components/galeria-dunas/galeria-dunas';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Marcas, Servicios, Experiencia, NuestroTaller, Opiniones, Cotizacion, Ubicacion, CtaFinal, GaleriaDunas, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
