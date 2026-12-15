import { Component } from '@angular/core';
import { TALLER } from '../../data/taller';

@Component({
  selector: 'app-cta-final',
  template: `
    <section class="final">
      <div class="container fila">
        <h2 class="titulo">¿Tu Jeep necesita una revisión?</h2>
        <a [href]="'https://wa.me/' + taller.whatsapp" target="_blank" rel="noopener" class="btn">Agendar por WhatsApp</a>
      </div>
    </section>
  `,
  styles: `
    .final { background: var(--accent); color: var(--accent-ink); padding: 4rem 0; }
    .fila { display: flex; justify-content: space-between; align-items: center; gap: 2rem; flex-wrap: wrap; }
    .titulo { margin: 0; max-width: 800px; }
    .btn { background: var(--accent-ink); color: var(--ink); border-color: var(--accent-ink); }
  `,
})
export class CtaFinal {
  protected readonly taller = TALLER;
}
