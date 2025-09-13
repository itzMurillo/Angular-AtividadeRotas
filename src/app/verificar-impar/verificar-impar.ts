import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-verificar-impar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './verificar-impar.html',
  styleUrls: ['./verificar-impar.css'],
})
export class VerificarImpar {
  numero1: number | null = null;
  mensagem: string | null = null;
  constructor(private router: Router) {}
  voltar() {
    this.router.navigate(['./home']);
  }

  calcular() {
    if (this.numero1 === null) {
      this.mensagem = null;
      return;
    }

    this.mensagem =
      this.numero1 % 2 !== 0 ? `${this.numero1} é ímpar` : 'Não é ímpar';
  }

  refresh() {
    this.numero1 = null;
    this.mensagem = null;
  }
}
