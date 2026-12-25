import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MODELOS, SERVICIOS, TALLER } from '../../data/taller';

@Component({
  selector: 'app-cotizacion',
  imports: [ReactiveFormsModule],
  templateUrl: './cotizacion.html',
  styleUrl: './cotizacion.scss',
})
export class Cotizacion {
  private readonly fb = inject(FormBuilder);
  protected readonly bloques = [
    { id: 'servicios', titulo: 'Mecánica y diagnóstico y preparación off-road', items: SERVICIOS.map(s => s.titulo) },
  ];
  protected readonly modelos = MODELOS;
  protected readonly correo = TALLER.correo;
  protected readonly anios = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() + 1 - i);
  protected readonly paso = signal(1);
  protected readonly enviado = signal(false);
  protected readonly estado = signal<'' | 'enviando' | 'ok' | 'error'>('');

  protected readonly form = this.fb.nonNullable.group({
    vehiculo: this.fb.nonNullable.group({
      modelo: ['', Validators.required],
      anio: ['', Validators.required],
    }),
    servicio: this.fb.nonNullable.group({
      servicio: ['', Validators.required],
      detalle: [''],
    }),
    contacto: this.fb.nonNullable.group({
      nombre: ['', Validators.required],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{7,}$/)]],
      correo: ['', Validators.email],
    }),
  });

  private grupoActual() {
    return [this.form.controls.vehiculo, this.form.controls.servicio, this.form.controls.contacto][this.paso() - 1];
  }

  protected siguiente() {
    const g = this.grupoActual();
    g.markAllAsTouched();
    if (g.valid) this.paso.update(p => p + 1);
  }

  protected atras() { this.paso.update(p => Math.max(1, p - 1)); }

  private mensaje(): string {
    const v = this.form.getRawValue();
    return `Hola, quisiera una cotización.\n` +
      `Vehículo: ${v.vehiculo.modelo} ${v.vehiculo.anio}\n` +
      `Servicio: ${v.servicio.servicio}\nDetalle: ${v.servicio.detalle || '-'}\n` +
      `Nombre: ${v.contacto.nombre}\nTeléfono: ${v.contacto.telefono}\nCorreo: ${v.contacto.correo || '-'}`;
  }

  private validar(): boolean {
    this.form.markAllAsTouched();
    this.enviado.set(this.form.valid);
    return this.form.valid;
  }

  protected enviarWhatsapp() {
    if (this.validar()) window.open(`https://wa.me/${TALLER.whatsapp}?text=${encodeURIComponent(this.mensaje())}`, '_blank');
  }

  protected async enviarCorreo() {
    if (!this.validar()) return;
    if (!TALLER.formulario) {
      window.location.href = `mailto:${TALLER.correo}?subject=${encodeURIComponent('Solicitud de cotización')}&body=${encodeURIComponent(this.mensaje())}`;
      return;
    }
    const v = this.form.getRawValue();
    this.estado.set('enviando');
    try {
      const r = await fetch(TALLER.formulario, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Cotización: ${v.vehiculo.modelo} ${v.vehiculo.anio}`,
          nombre: v.contacto.nombre, telefono: v.contacto.telefono, email: v.contacto.correo,
          vehiculo: `${v.vehiculo.modelo} ${v.vehiculo.anio}`, servicio: v.servicio.servicio,
          detalle: v.servicio.detalle, mensaje: this.mensaje(),
        }),
      });
      this.estado.set(r.ok ? 'ok' : 'error');
    } catch {
      this.estado.set('error');
    }
  }

  protected invalido(ruta: string): boolean {
    const c = this.form.get(ruta);
    return !!c && c.invalid && c.touched;
  }
}
