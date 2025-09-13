import { Routes } from '@angular/router';
import { Home } from './home/home';
import { BalancaComponent } from './balanca/balanca';
import { ConsultaProduto } from './consulta-produto/consulta-produto';
import { MaiorNumero } from './maior-numero/maior-numero';
import { MediasComponent } from './medias/medias';
import { MenorNumero } from './menor-numero/menor-numero';
import { SomaComponent } from './soma/soma';
import { VendasComponent } from './vendas/vendas';
import { VerificarImpar } from './verificar-impar/verificar-impar';
import { ContadorNomes } from './contador-nomes/contador-nomes';
import { ListaCompras } from './lista-compras/lista-compras';
import { ListaNumeros } from './lista-numeros/lista-numeros';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'balanca', component: BalancaComponent },
  { path: 'consulta-produto', component: ConsultaProduto },
  { path: 'maior-numero', component: MaiorNumero },
  { path: 'medias', component: MediasComponent },
  { path: 'menor-numero', component: MenorNumero },
  { path: 'soma', component: SomaComponent },
  { path: 'vendas', component: VendasComponent },
  { path: 'verificar-impar', component: VerificarImpar },
  { path: 'contador-nomes', component: ContadorNomes },
  { path: 'lista-compras', component: ListaCompras },
  { path: 'lista-numeros', component: ListaNumeros },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
