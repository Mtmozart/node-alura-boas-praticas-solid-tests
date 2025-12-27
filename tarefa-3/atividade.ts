  interface Conzinhar {
    fazerLanche(): void
  }
  
  class CozinheiroPai implements Conzinhar {
      fazerLanche(): void {
          throw new Error("Method not implemented.");
      }
   
  }

  class CozinheiraFilha implements Conzinhar {
    fazerLanche(): string {
      throw new Error("Não sei fazer lanches");
    }
    fazerSuco(): string {
      return "Preparando um suco bem refrescante";
    }
  }

  const cozinheiroPai = new CozinheiroPai();
  console.log(cozinheiroPai.fazerLanche()); // Saída: X-Burguer simples

  const cozinheiraFilha = new CozinheiraFilha();
  console.log(cozinheiraFilha.fazerLanche()); //Erro!

  // Solucao alura
  class CozinheiroPai2 {
  fazerLanche(): string {
    return "X-Burguer simples";
  }
}

class CozinheiraFilha2 extends CozinheiroPai {
  fazerLanche(): string {
    return super.fazerLanche() + ", adicionando bacon, ovo, frango e mais!";
  }
  fazerSuco(): string {
    return "Preparando um suco bem refrescante";
  }
}

const cozinheiroPai2 = new CozinheiroPai();
console.log(cozinheiroPai.fazerLanche()); // Saída: X-Burguer simples

const cozinheiraFilha2 = new CozinheiraFilha();
console.log(cozinheiraFilha.fazerLanche()); // Saída: X-Burguer simples, adicionando bacon, ovo e mais!