import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('projetointegrador');



  nome = 'Carlos';
  idade = 25;
  curso = 'Sistemas de Informação';
  
}
