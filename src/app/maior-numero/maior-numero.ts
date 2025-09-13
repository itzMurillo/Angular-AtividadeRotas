import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-maior-numero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './maior-numero.html',
  styleUrls: ['./maior-numero.css'],
})
export class MaiorNumero {
  numero1: number | null = null;
  numero2: number | null = null;
  resultado: number | null = null;

  constructor(private router: Router) {}

  voltar() {
    this.router.navigate(['./home']);
  }

  calcular() {
    let n1 = Number(this.numero1) || 0;
    let n2 = Number(this.numero2) || 0;

    if (n1 > n2) {
      this.resultado = n1;
    } else if (n1 < n2) {
      this.resultado = n2;
    } else {
      this.resultado = n1;
    }
  }

  refresh() {
    this.numero1 = null;
    this.numero2 = null;
    this.resultado = null;
  }
}
