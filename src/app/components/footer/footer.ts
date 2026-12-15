import { Component } from '@angular/core';
import { NAV, TALLER } from '../../data/taller';

@Component({
  selector: 'app-footer',
  template: `
    <footer>
      <div class="container">
        <p class="grande">{{ taller.nombre }}</p>
        <nav>@for (n of nav; track n[0]) { <a [href]="'#' + n[0]">{{ n[1] }}</a> }</nav>
        <div class="fila mono"><span>{{ taller.telefono }} · {{ taller.correo }}</span><span>© {{ anio }}</span></div>
      </div>
    </footer>
    <a class="wa-flotante" [href]="'https://wa.me/' + taller.whatsapp" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp"><svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg></a>
  `,
  styles: `
    footer { background: var(--bg); color: var(--muted); padding: 4rem 0 2rem; border-top: 1px solid var(--line); overflow: hidden; }
    .grande { font-family: var(--f-display); font-weight: 900; text-transform: uppercase; font-size: clamp(3rem, 13vw, 11rem); line-height: .85; margin: 0 0 2rem; color: var(--ink); }
    nav { display: flex; flex-wrap: wrap; gap: .5rem 1.5rem; margin-bottom: 2rem; }
    nav a { color: var(--muted); text-decoration: none; font-family: var(--f-mono); font-size: .78rem; letter-spacing: .1em; text-transform: uppercase; }
    nav a:hover { color: var(--accent); }
    .fila { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; font-size: .8rem; letter-spacing: .08em; }
    .wa-flotante { position: fixed; right: 1.25rem; bottom: 1.25rem; width: 58px; height: 58px; border-radius: 50%;
      background: #25d366; color: #fff; display: grid; place-items: center; text-decoration: none;
      box-shadow: 0 6px 18px rgba(0,0,0,.3); z-index: 60; }
  `,
})
export class Footer {
  protected readonly taller = TALLER;
  protected readonly nav = NAV;
  protected readonly anio = new Date().getFullYear();
}
