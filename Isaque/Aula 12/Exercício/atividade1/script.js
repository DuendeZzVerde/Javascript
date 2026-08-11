class User{
    constructor(nome, cpf, agencia, conta, saldo){
        this.nome = nome;
        this.cpf = cpf;
        this.agencia = agencia;
        this.conta = conta;
        this.saldo = saldo;
    }

    depositar(valor){
        saldo += valor;
    }

    sacar(valor){
        if (thid.saldo <= valor) {
            alert("Saldo insuficiente");
        }else {
            this.saldo -= valor;
        }
    }

    exibirSaldo(){
        alert("Seu saldo é de R$" + this.saldo);
    }
}

User = new User("Isaque", "123", "1234", "21088-1", 0);
user.exibirSaldo();

user.depositar(1000);

function sacar() {
    let valor = prompt("Qual valor deseja sacar?");
    valor = parseFloat(valor);
    this.user.deppositar(valor); 
}

function depositar() {
    let valor = prompt("Qual valor deseja depositar?");
    valor = parseFloat(valor);
    this.user.deppositar(valor);
}

function mostrar() {
    this.user.exibirSaldo();
}