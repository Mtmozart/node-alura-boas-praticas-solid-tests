import { CalcularSalario } from "./CalculaSalario";
import Colaborador from "./Colaborador";

export class Pagamentos {
    constructor (private servicoCalculaSalario: CalcularSalario) {}
      pagar(colaborador: Colaborador) {
        const salarioColaborador = this.servicoCalculaSalario.calcular(colaborador.cargo);
        colaborador.saldo = salarioColaborador;
    }
}