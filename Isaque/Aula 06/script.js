//Criação da função (sem retorno e sem parametro)
function boasVindas() {
    console.log("Seja bem-vindo");
}

// Invocar a função (chamada da função)
boasVindas();

function boasVindasComNome(nome){
    console.log("Seja bem-vindo " + nome)
}

boasVindasComNome("Isaque");

//Criação da função com retorno e com parametro

function somar(a,b){
    const soma = a + b;
    return soma;
}

console.log("A soma de 20 + 20 = " + somar(20,20));

console.log("A soma de 20 + 7 = " + somar(20,7));

resultado = somar(20,7);

//Função com retorno

function verfivicarIdade(idade){
    return idade >= 18;
}

let nome = "Isaque ";
let idade = 17;

if (verfivicarIdade(idade)){
    console.log(nome + "Pode consumir bebidas alcoolicas");
}else{
    console.log(nome + "Não pode consumir bebidas alcoolicas");
}

