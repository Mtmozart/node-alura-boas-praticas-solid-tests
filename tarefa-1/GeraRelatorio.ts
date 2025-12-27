import { CalcularSalario } from "./CalculaSalario"
import Colaborador from "./Colaborador"

export default class GeraRelatorio {
    constructor(private _colaboradores: Colaborador[], private _servicoCalculaSalario: CalcularSalario) {}
        gerarJSON() {
        let relatorio = this._colaboradores.map((colaborador) => {
            return ({
                nome: colaborador.nome,
                cargo: colaborador.cargo,
                salario: this._servicoCalculaSalario.calcular(colaborador.cargo),
            })
        })
        return JSON.stringify(relatorio)
    };
}