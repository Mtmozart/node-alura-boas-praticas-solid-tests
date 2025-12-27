class Restaurante {
  constructor(
    private chef = new Chef(),
    private garcon = new Garcon(),
    private ajudante = new Ajudante()
  ) {}

  iniciar(
  ) {
    this.ajudante.organizarMesas();
    this.chef.cozinharPratoPrincipal();
    this.garcon.servirBebidas();
    this.ajudante.limpar();
    this.chef.prepararSobremesa();
    this.garcon.servirBebidas();
  }
}


class Chef {
 cozinharPratoPrincipal() {
    console.log("Preparando o prato principal");
  }
 prepararSobremesa() {
    console.log("Fazendo as sobremesas...");
  }
}

class Garcon {
   servirBebidas() {
    console.log("Servindo as bebidas...");
  }
    anotarPedido() {
    console.log("Anotando o pedido...");
  }
}

class Ajudante {    
  organizarMesas() {
    console.log("Organizando as mesas...");
  }

  limpar() {
    console.log("Limpando o local...");
  }
}
const restaurante = new Restaurante();
restaurante.iniciar();