import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-consulta-produto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './consulta-produto.html',
  styleUrls: ['./consulta-produto.css'],
})
export class ConsultaProduto {
  codigo: string = '';
  resultado: string | null = null;

  constructor(private router: Router) {}

  voltar() {
    this.router.navigate(['./home']);
  }

  pesquisar() {
    if (this.codigo === '001') {
      this.resultado = 'Parafuso';
    } else if (this.codigo === '002') {
      this.resultado = 'Porca';
    } else if (this.codigo === '003') {
      this.resultado = 'Prego';
    } else {
      this.resultado = 'Diversos';
    }
  }

  refresh() {
    this.codigo = '';
    this.resultado = null;
  }
}
