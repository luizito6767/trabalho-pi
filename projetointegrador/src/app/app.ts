import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('projetointegrador');



  nome = 'Rafael Rosa';
  idade = 21;
  curso = 'Engenharia de Software';

  produto = 'Teclado';
  preco = 150;
  quantidade = 3;

}
