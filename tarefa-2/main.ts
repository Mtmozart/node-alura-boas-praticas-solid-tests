
    const MES_COMERCIAL = 20;

    interface ContratoRemunerado {
        titulo: string

        remuneracao(): number;
    }

    class ContratoClt implements ContratoRemunerado {
       
        private GANHO_POR_HORA_CLT = 24;
        private CARGA_HORARIA_DIARIA_CLT = 8;

        remuneracao(): number {
           return this.GANHO_POR_HORA_CLT * this.CARGA_HORARIA_DIARIA_CLT * MES_COMERCIAL;
        }
        titulo: string = 'CLT';
    }

    class Estagio {        
        private GANHO_POR_HORA_ESTAGIARIO = 14;
        private CARGA_HORARIA_DIARIA_ESTAGIARIO = 4;

       remuneracao(): number {
           return this.GANHO_POR_HORA_ESTAGIARIO * this.CARGA_HORARIA_DIARIA_ESTAGIARIO * MES_COMERCIAL;
        }
         titulo: string = 'Estágio';
    }

    class Pj implements ContratoRemunerado{
       private GANHO_POR_HORA_PJ = 14;
       private CARGA_HORARIA_DIARIA_PJ = 4;
        remuneracao(): number {
              return this.CARGA_HORARIA_DIARIA_PJ * this.GANHO_POR_HORA_PJ * MES_COMERCIAL;
        }
         titulo: string = 'PJ';
    }

    class FolhaDePagamento {
        static calcularSalarioMensal(funcionario: ContratoRemunerado): number {
          return  funcionario.remuneracao() *MES_COMERCIAL
        }
    }


    const funcionarioClt = new ContratoClt();
    const funcionarioEstagiario = new Estagio();
    const funcionarioP = new Pj()
    console.log(`Sou ${funcionarioClt.titulo} e meu salário líquido mensal é R$ ${FolhaDePagamento.calcularSalarioMensal(funcionarioClt)}`)
    console.log(`Sou ${funcionarioEstagiario.titulo} e meu salário líquido mensal é R$ ${FolhaDePagamento.calcularSalarioMensal(funcionarioEstagiario)}`)
    console.log(`Sou ${funcionarioP.titulo} e meu salário líquido mensal é R$ ${FolhaDePagamento.calcularSalarioMensal(funcionarioP)}`)
