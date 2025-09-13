import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menor-numero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menor-numero.html',
  styleUrl: './menor-numero.css',
})
export class MenorNumero {
  numero1: number | null = null;
  numero2: number | null = null;
  numero3: number | null = null;
  numero4: number | null = null;
  resultado: number | null = null;
  constructor(private router: Router) {}
  voltar() {
    this.router.navigate(['./home']);
  }

  calcular() {
    let n1 = Number(this.numero1) || 0;
    let n2 = Number(this.numero2) || 0;
    let n3 = Number(this.numero3) || 0;
    let n4 = Number(this.numero4) || 0;

    let menor = n1;

    if (n2 < menor) {
      menor = n2;
    }
    if (n3 < menor) {
      menor = n3;
    }
    if (n4 < menor) {
      menor = n4;
    }

    this.resultado = menor;
  }

  refresh() {
    this.numero1 = null;
    this.numero2 = null;
    this.numero3 = null;
    this.numero4 = null;
    this.resultado = null;
  }
}
