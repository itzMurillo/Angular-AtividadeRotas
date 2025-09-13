import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-medias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medias.html',
  styleUrls: ['./medias.css'],
})
export class MediasComponent {
  numero1: number | null = null;
  numero2: number | null = null;
  numero3: number | null = null;

  mediaSimples: number | null = null;
  mediaPonderada: number | null = null;
  somaDasMedias: number | null = null;
  mediaDasMedias: number | null = null;

  constructor(private router: Router) {}

  voltar() {
    this.router.navigate(['./home']);
  }

  calcular() {
    this.mediaSimples = this.calcular_media();
    this.mediaPonderada = this.calcular_med_ponde();
    this.somaDasMedias = this.mediaSimples + this.mediaPonderada;
    this.mediaDasMedias = (this.mediaSimples + this.mediaPonderada) / 2;
  }

  calcular_media() {
    let n1 = Number(this.numero1) || 0;
    let n2 = Number(this.numero2) || 0;
    let n3 = Number(this.numero3) || 0;
    return (n1 + n2 + n3) / 3;
  }

  calcular_med_ponde() {
    let n1 = Number(this.numero1) || 0;
    let n2 = Number(this.numero2) || 0;
    let n3 = Number(this.numero3) || 0;
    return (n1 * 3 + n2 * 2 + n3 * 5) / (3 + 2 + 5);
  }

  calcular_duas_med() {
    return this.calcular_media() + this.calcular_med_ponde();
  }

  calcular_med_medias() {
    let mediaSimples = this.calcular_media();
    let mediaPonderada = this.calcular_med_ponde();
    return (mediaSimples + mediaPonderada) / 2;
  }

  refresh() {
    this.numero1 = null;
    this.numero2 = null;
    this.numero3 = null;

    this.mediaSimples = null;
    this.mediaPonderada = null;
    this.somaDasMedias = null;
    this.mediaDasMedias = null;
  }
}
