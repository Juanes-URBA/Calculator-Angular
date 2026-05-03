import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  total = 0;
  actual = '';
  operacion = '';
  operador = '+';

  agregarNumero(numero: number) {
    this.actual += numero;
    this.operacion += numero;
  }

  agregarOperador(op: string) {
    this.calcularParcial();
    this.operador = op;
    this.operacion += op;
    this.actual = '';
  }

  calcularParcial() {
    const numero = Number(this.actual);

    if (this.operador === '+') this.total += numero;
    if (this.operador === '-') this.total -= numero;
    if (this.operador === '*') this.total *= numero;
    if (this.operador === '/') this.total /= numero;
  }

  calcular() {
    this.calcularParcial();
    this.operacion = this.total.toString();
    this.actual = this.operacion;
    this.total = 0;
    this.operador = '+';
  }

  borrar() {
    this.operacion = '';
    this.actual = '';
    this.total = 0;
    this.operador = '+';
  }
}