import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vendas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vendas.html',
  styleUrl: './vendas.css',
})
export class VendasComponent {
  numero1: number | null = null;
  numero2: number | null = null;
  resultado: number | null = null;
  constructor(private router: Router) {}
  voltar() {
    this.router.navigate(['./home']);
  }

  descontar() {
    let n1 = Number(this.numero1) || 0;
    let n2 = Number(this.numero2) || 0;
    this.resultado = n2 - n1;
  }

  refresh() {
    this.numero1 = null;
    this.numero2 = null;
    this.resultado = null;
  }
}
