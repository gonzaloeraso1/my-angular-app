import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-first-component',
  templateUrl: './first-component.component.html',
  styleUrls: ['./first-component.component.scss']
})
export class FirstComponentComponent implements OnInit {
  numero: number = 0;
  numero2: number = 0;
  resultado: number = 0;

sumar() {
  this.resultado = Number(this.numero) + Number(this.numero2);
}

restar() {
  this.resultado = Number(this.numero) - Number(this.numero2);
}

multiplicar() {
  this.resultado = Number(this.numero) * Number(this.numero2);
}

dividir() {
  this.resultado = Number(this.numero) / Number(this.numero2);
}

potencia() {
  this.resultado = Math.pow(+this.numero, +this.numero2);
}

raizCuadrada() {
  this.resultado = Math.sqrt(this.numero);
}
  constructor() { }

  ngOnInit(): void {
  }
}
