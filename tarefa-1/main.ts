import { CalcularSalario } from "./CalculaSalario";
import Colaborador from "./Colaborador";
import { Cargos } from "./enum/cargos";
import GeraRelatorio from "./GeraRelatorio";
import { Pagamentos } from "./Pagamento";
import QuadroColaboradores from "./QuadroColaboradores";

const quadroColaboradores = new QuadroColaboradores();
const calcularSalario = new CalcularSalario()
const geradorDeRelatorio = new GeraRelatorio(quadroColaboradores.colaboradores, calcularSalario)
const pagamentos = new Pagamentos(calcularSalario)

const colaborador1 = new Colaborador("José", Cargos.Estagiario);
const colaborador2 = new Colaborador("Maria", Cargos.Junior);
const colaborador3 = new Colaborador("João", Cargos.Pleno);

quadroColaboradores.contratarColaborador(colaborador1);
quadroColaboradores.contratarColaborador(colaborador2);
quadroColaboradores.contratarColaborador(colaborador3);

console.log(geradorDeRelatorio.gerarJSON());
console.log(colaborador1);
pagamentos.pagar(colaborador1);
console.log(colaborador1);