import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ProdutoComponente } from "./produto/produto-componente/produto-componente";
import { ClienteComponente } from './cliente/cliente-componente copy/cliente-componente';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ClienteComponente, ProdutoComponente],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly titulo = signal('Trabalhando com componentes');
}
