import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LibroInterface } from '../interfaces/libro.interface';
import { LibroService } from '../services/libro.service';

type ClienteFactura = {
  nombre: string;
  documento: string;
  email: string;
};

type FacturaItem = {
  titulo: string;
  autor: string;
  genero: string;
  anio_publicacion: number;
  cantidad: number;
  precio_unitario: number;
  subtotal: number;
  iva: number;
  total: number;
};

type FacturaData = {
  numero: string;
  fecha: string;
  cliente: ClienteFactura;
  item: FacturaItem;
};

@Component({
  selector: 'app-libro',
  imports: [RouterLink, CommonModule],
  templateUrl: './libro.component.html',
  styleUrl: './libro.component.css',
})
export class LibroComponent implements OnInit {
  listaLibros = signal<LibroInterface[]>([]);
  facturaData: FacturaData | null = null;

  constructor(private readonly libroService: LibroService) {}

  ngOnInit(): void {
    this.cargarLista();
  }

  cargarLista() {
    this.libroService.todos().subscribe((lista) => {
      this.listaLibros.set(Array.isArray(lista) ? lista : []);
    });
  }

  eliminar(id: number) {
    this.libroService.eliminar(id).subscribe((response) => {
      if (response == null) {
        alert('El libro fue eliminado con éxito');
        this.cargarLista();
      }
    });
  }

  // ====== FACTURA + PRINT ======
  factura(libro: LibroInterface) {
    const cliente = this.clienteAleatorio();
    const fecha = this.formatoFecha(new Date());
    const numero = this.numeroFactura();

    // Cantidad fija para el ejemplo académico
    const cantidad = 1;

    // Si precio viene 0, simulamos (solo para imprimir)
    const precioUnit =
      Number(libro.precio_unitario ?? 0) > 0
        ? Number(libro.precio_unitario)
        : this.precioAleatorio();

    const subtotal = this.redondear(precioUnit * cantidad);

    // IVA: si backend manda iva > 0 lo usamos, si no calculamos 12%
    const ivaBackend = Number(libro.iva ?? 0);
    const iva = ivaBackend > 0 ? this.redondear(ivaBackend) : this.redondear(subtotal * 0.12);

    const total = this.redondear(subtotal + iva);

    this.facturaData = {
      numero,
      fecha,
      cliente,
      item: {
        titulo: libro.titulo,
        autor: libro.autor,
        genero: libro.genero,
        anio_publicacion: Number(libro.anio_publicacion),
        cantidad,
        precio_unitario: precioUnit,
        subtotal,
        iva,
        total,
      },
    };

    // Espera a que Angular pinte el HTML, y luego imprime
    setTimeout(() => window.print(), 0);
  }

  private clienteAleatorio(): ClienteFactura {
    const clientes: ClienteFactura[] = [
      { nombre: 'María Paredes', documento: '1723456789', email: 'maria.paredes@gmail.com' },
      { nombre: 'Carlos Andrade', documento: '0912345678', email: 'carlos.andrade@gmail.com' },
      { nombre: 'Ana Torres', documento: '1809876543', email: 'ana.torres@gmail.com' },
      { nombre: 'Luis Vega', documento: '1102345678', email: 'luis.vega@gmail.com' },
    ];
    return clientes[Math.floor(Math.random() * clientes.length)];
  }

  private numeroFactura(): string {
    // Ej: FAC-2026-000123
    const rnd = Math.floor(Math.random() * 900000) + 100000;
    return `FAC-${new Date().getFullYear()}-${rnd}`;
  }

  private formatoFecha(d: Date): string {
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }

  private precioAleatorio(): number {
    // precio ficticio entre $8 y $25
    const min = 8;
    const max = 25;
    return this.redondear(Math.random() * (max - min) + min);
  }

  private redondear(n: number): number {
    return Math.round(n * 100) / 100;
  }
}