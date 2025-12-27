# solid - E lá vamos nós novamente

# 🔗 Acoplamento em Engenharia de Software

No desenvolvimento de software, **buscar baixo acoplamento** é essencial para criar sistemas **flexíveis, modulares e fáceis de manter**.
O **acoplamento** representa o grau de dependência entre módulos ou componentes de um sistema.

## 🧩 O que é Acoplamento?

* **Alto acoplamento** → módulos fortemente interligados; mudanças em um afetam os outros.
* **Baixo acoplamento** → módulos independentes; alterações têm impacto mínimo.

O ideal é sempre **minimizar o acoplamento**, garantindo código mais limpo e sustentável.


## ⚙️ Principais Tipos de Acoplamento

### 1️⃣ Data Coupling (Acoplamento de Dados)

Os módulos compartilham apenas dados necessários entre si.

```typescript
class Usuario {
  constructor(private nome: string) {}
  getNome(): string { return this.nome; }
}

class GerenciadorUsuario {
  constructor(private usuario: Usuario) {}
  mostrarNomeUsuario(): void {
    console.log(this.usuario.getNome());
  }
}
```


### 2️⃣ Stamp Coupling (Acoplamento por Carimbo)

Os módulos compartilham uma estrutura de dados complexa, mas usam apenas parte dela.

```typescript
class Pedido {
  constructor(private id: number, private descricao: string, private valor: number) {}
  getId(): number { return this.id; }
}

class GerenciadorPedido {
  constructor(private pedido: Pedido) {}
  mostrarIdPedido(): void {
    console.log(this.pedido.getId());
  }
}
```


### 3️⃣ Control Coupling (Acoplamento de Controle)

Um módulo controla o fluxo de outro via parâmetros de controle.

```typescript
class ProcessadorPagamento {
  processarPagamento(status: boolean): void {
    console.log(status ? "Pagamento processado." : "Falha no pagamento.");
  }
}

class CarrinhoCompras {
  constructor(private processador: ProcessadorPagamento) {}
  finalizarCompra(status: boolean): void {
    this.processador.processarPagamento(status);
  }
}
```

### 4️⃣ Common Coupling (Acoplamento Comum)

Módulos compartilham uma dependência comum.

```typescript
class Log {
  registrarMensagem(msg: string): void {
    console.log(`[LOG] ${msg}`);
  }
}

class ServicoAutenticacao {
  constructor(private log: Log) {}
  autenticarUsuario(): void {
    this.log.registrarMensagem("Usuário autenticado com sucesso.");
  }
}
```

### 5️⃣ Content Coupling (Acoplamento de Conteúdo)

Um módulo acessa diretamente a implementação interna de outro — o tipo **mais forte** de acoplamento.

```typescript
class Calculadora {
  private resultado: number = 0;
  somar(a: number, b: number): void { this.resultado = a + b; }
  obterResultado(): number { return this.resultado; }
}

class Logger {
  constructor(private calculadora: Calculadora) {}
  registrarLog(): void {
    console.log(`Resultado: ${this.calculadora.obterResultado()}`);
  }
}
```

## ✅ Vantagens do Baixo Acoplamento

* **Facilidade de manutenção**
* **Maior modularidade**
* **Melhor escalabilidade**

## ⚠️ Desvantagens do Alto Acoplamento

* **Maior complexidade**
* **Menor flexibilidade**
* **Dificuldade de testes e reuso**


## 📚 Leituras Recomendadas

* [Coupling and Cohesion – Software Engineering](https://www.geeksforgeeks.org/software-engineering-coupling-and-cohesion/)
* [Data Coupling – Types of Coupling](https://medium.com/@codingfreak/data-coupling-in-software-engineering-8e0b9df6a5a4)

# coesão


# 🧱 Coesão em Engenharia de Software

No desenvolvimento de software, **coesão** se refere a **quão relacionadas e focadas são as responsabilidades de um módulo**.

* **Alta coesão** → o módulo tem um propósito bem definido.
* **Baixa coesão** → o módulo mistura responsabilidades não relacionadas.

Assim como o acoplamento, a coesão afeta diretamente a **qualidade, modularidade e manutenibilidade** de um sistema.


## ⚙️ Principais Tipos de Coesão

### 1️⃣ Coesão Funcional

Os elementos do módulo realizam **uma única função bem definida**.

```typescript
class Calculadora {
  somar(a: number, b: number): number { return a + b; }
  subtrair(a: number, b: number): number { return a - b; }
  multiplicar(a: number, b: number): number { return a * b; }
  dividir(a: number, b: number): number { return a / b; }
}
```

➡️ Cada método contribui diretamente para o propósito principal da classe.


### 2️⃣ Coesão Sequencial

A **saída de uma operação é usada como entrada da próxima**, formando um fluxo lógico.

```typescript
class ProcessoPedido {
  processarPedido(pedido: Pedido): void {
    this.validarPedido(pedido);
    this.atualizarEstoque(pedido);
    this.enviarConfirmacao(pedido);
  }

  validarPedido(pedido: Pedido): void {}
  atualizarEstoque(pedido: Pedido): void {}
  enviarConfirmacao(pedido: Pedido): void {}
}
```

➡️ Cada etapa depende da anterior para completar o processo.


### 3️⃣ Coesão Temporal

Os métodos estão **relacionados pelo momento em que são executados**, e não pela função.

```typescript
class AgendadorTarefas {
  agendarTarefa(tarefa: Tarefa, hora: string): void {}
  cancelarTarefa(tarefa: Tarefa): void {}
  executarTarefa(tarefa: Tarefa): void {}
}
```

➡️ Os métodos devem ocorrer em momentos específicos — por exemplo, agendar, executar ou cancelar tarefas.


### 4️⃣ Coesão Lógica

Os elementos do módulo compartilham **uma lógica comum ou tratam dos mesmos dados**.

```typescript
class ValidadorFormulario {
  validarCampoRequerido(valor: string): boolean {
    return valor.trim() !== '';
  }

  validarCampoEmail(valor: string): boolean {
    return /\S+@\S+\.\S+/.test(valor);
  }

  validarFormulario(formulario: Formulario): boolean {
    return this.validarCampoRequerido(formulario.nome)
        && this.validarCampoEmail(formulario.email);
  }
}
```

➡️ Todos os métodos estão ligados à lógica de validação.


### 5️⃣ Coesão Coincidental

Os métodos **não têm relação entre si** — são agrupados por conveniência.

```typescript
class Utilitario {
  gerarRelatorio(dados: any): void {}
  enviarEmail(destinatario: string, mensagem: string): void {}
  calcularImpostos(dados: any): void {}
}
```

➡️ Cada método trata de algo diferente, o que reduz a clareza e a manutenibilidade.


## ✅ Benefícios da Alta Coesão

* Código mais **organizado e legível**
* **Facilidade de manutenção** e testes isolados
* **Reutilização** de módulos e componentes
* **Maior escalabilidade** do sistema


## 📚 Leituras Recomendadas

* [Coupling and Cohesion – Software Engineering](https://www.geeksforgeeks.org/software-engineering-coupling-and-cohesion/)
* [Types of Cohesion](https://www.tutorialspoint.com/software_engineering/software_design_basics.htm)

### 🧠 Princípios KISS, DRY e YAGNI

Os princípios **KISS**, **DRY** e **YAGNI** complementam o **SOLID** e são fundamentais para o desenvolvimento de software limpo, simples e de fácil manutenção.

---

#### **KISS (Keep It Simple, Stupid)**

> “Mantenha isso simples!”

O princípio KISS defende que sistemas funcionam melhor quando são simples. Evite complexidade desnecessária e escolha sempre a solução mais direta que atenda aos requisitos.

**Exemplo:**

```ts
// Simples e direto
function calcularIdade(dataNascimento: Date): number {
  return new Date().getFullYear() - dataNascimento.getFullYear();
}
```

**Relação com SOLID:** fortalece o **SRP (Single Responsibility Principle)**, garantindo que cada classe/método tenha uma única responsabilidade.

---

#### **DRY (Don't Repeat Yourself)**

> “Não se repita.”

O DRY busca eliminar repetições de lógica no código. Cada parte do sistema deve ter uma única representação, promovendo reutilização e manutenção mais fácil.

**Exemplo:**

```ts
function calcularAreaRetangulo(altura: number, largura: number): number {
  return altura * largura;
}

function calcularPerimetroRetangulo(altura: number, largura: number): number {
  return 2 * (altura + largura);
}
```

**Relação com SOLID:** reforça o **SRP** e o **OCP (Open/Closed Principle)**, tornando o código mais modular e extensível sem duplicação.

---

#### **YAGNI (You Aren’t Gonna Need It)**

> “Você não vai precisar disso.”

Evite implementar funcionalidades antes que sejam realmente necessárias. Isso reduz complexidade e mantém o código focado no que é essencial.

**Exemplo:**

```ts
class Usuario {
  constructor(private nome: string, private email: string) {}

  enviarEmail(destinatario: string, assunto: string, corpo: string): void {
    console.log(`Enviando email de ${this.email} para ${destinatario}`);
  }
}
```

**Relação com SOLID:** reforça o **SRP** e o **ISP (Interface Segregation Principle)**, mantendo classes e interfaces coesas e sem responsabilidades extras.

---

### 🧩 Conclusão

Os princípios **KISS**, **DRY** e **YAGNI** ajudam a criar sistemas **simples**, **reutilizáveis** e **enxutos**. Aplicados em conjunto com o **SOLID**, promovem **código limpo**, **modular** e **de fácil manutenção**, elevando a qualidade e a longevidade do software.
