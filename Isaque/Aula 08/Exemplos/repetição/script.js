// Repetição indefinida: faça-enquanto || enquanto-faça

let opcao;
let iteracao = 0;
do {
    alert("Total de repetições " + iteracao);
    opcao = prompt("Digite uma opção: 1- comprar 2- vender 3- minha conta 4- sair");
    iteracao++;
} while (opcao != 4);
alert("Você terminou com " + iteracao + " Itarações");

// Repetição definida
iteracao =  0;
while (iteracao < 20){
    console.log("Iterção: " + iteracao);
    iteracao++;
    
}