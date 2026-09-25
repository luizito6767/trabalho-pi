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
  estoque = 3;


  imagemProduto = 'https://images.pexels.com/photos/30716697/pexels-photo-30716697.jpeg';
  descricaoImagem = 'Foto de exemplo';


  formularioValido = true;


  curtidas = 0;
  curtir() {
    this.curtidas++;
}


   quantidade = 0;
  incrementar() {
    this.quantidade++;
  }


  decrementar() {
    if (this.quantidade > 0) {
      this.quantidade--;
    }
  }


  nomeDigitado = '';


  produtoCadastro = '';
  precoCadastro: number = 0;
  quantidadeCadastro: number = 0;

  loja = "loja angular pai";

}

