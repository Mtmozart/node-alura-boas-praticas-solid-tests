interface Pagamento {
    valor: number;
    pagar(): void
}

class PagamentoCheque implements Pagamento {
    valor: number;

    constructor(valor: number) {
        this.valor = valor;
    }
    pagar(): void {
        console.log('cheque')
    }
}


class PagamentoDinheiro implements Pagamento {
    valor: number;

    constructor(valor: number) {
        this.valor = valor;
    }
    pagar(): void {
        console.log('dinheiro')
    }

  
}

class PagamentoPorPix implements Pagamento {
    valor: number;

    constructor(valor: number) {
        this.valor = valor;
    }
    pagar(): void {
        console.log('pix')
    }

}

class PagamentoBoleto implements Pagamento {
    valor: number;

    constructor(valor: number) {
        this.valor = valor;
    }
    pagar(): void {
        console.log('boleto')
    }

}

const pagamentoCheque = new PagamentoCheque(100);
pagamentoCheque.pagar();

const pagamentoDinheiro = new PagamentoDinheiro(200);
pagamentoDinheiro.pagar();

const pagamentoTransferencia = new PagamentoPorPix(300);
pagamentoTransferencia.pagar();

const boleto = new PagamentoBoleto(300);
boleto.pagar();