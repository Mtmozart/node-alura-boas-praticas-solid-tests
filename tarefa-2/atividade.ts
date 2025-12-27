
interface Bater  {
    titulo: string
    bater(): void 
}

class Globo implements Bater {
    titulo: string = 'globo';
    bater(): void {
        console.log("Com esse batedor eu posso fazer sorvete!");
    }
}

class Leque implements Bater {
    titulo: string = 'leque';
    bater(): void {
        console.log("Com esse batedor eu posso fazer biscoito!");
    }
}

class Gancho implements Bater {
    titulo: string = 'gancho';
    bater(): void {
       console.log("Com esse batedor eu posso fazer pão!");
    }
}

class BatedeiraPlanetaria {
    acessorio: Bater;

    constructor(acessorio: Bater) {
      this.acessorio = acessorio;
    }

    bater() {
      this.acessorio.bater();
    }
  }
   const ganchoAcessorio = new Gancho()
   const batedeira = new  BatedeiraPlanetaria(ganchoAcessorio)
   console.log(batedeira.bater(), console.log(batedeira.acessorio))
    