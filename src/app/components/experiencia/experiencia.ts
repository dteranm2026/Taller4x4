import { Component } from '@angular/core';
import { TALLER } from '../../data/taller';

@Component({
  selector: 'app-experiencia',
  template: `
    <section class="exp">
      <div class="container fila">
        <div>
          <p class="kicker">Desde {{ taller.desde }}</p>
          <h2 class="titulo">Años cuidando Jeeps en Lima.</h2>
        </div>
        <div class="cta">
          <a [href]="'https://wa.me/' + taller.whatsapp" target="_blank" rel="noopener" class="btn">Escríbenos</a>
          <a href="#servicios" class="btn btn-outline">Ver servicios</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .exp { padding: 5rem 0; background: linear-gradient(90deg, rgba(14,14,14,.95), rgba(14,14,14,.7)), var(--exp-bg) center/cover; border-block: 1px solid var(--line); }
    .fila { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; }
    .titulo { margin: 0; max-width: 760px; }
    .cta { display: flex; gap: 1rem; flex-wrap: wrap; }
  `,
})
export class Experiencia {
  protected readonly taller = TALLER;
}
