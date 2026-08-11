//Declaraçâo
let nome;
let idade;
let saldoDaConta;
let tituloDeEleitor;
let dataNascimento;
//Atribuiçâo da variavel
nome = "Isaque"; //String
idade = 17; //Number -> Integer
saldoDaConta = 67,5; //Number -> Float / Double
tituloDeEleitor = true; //Boolean
dataNascimento = new Date(2008, 7, 21, 3, 33, 33) //date

// function getNome(){
//     let nome;
//     nome = "Ronaldo";
//     console.log(nome);
// }

console.log(nome.toUpperCase());
console.log(idade);
console.log("R$" + saldoDaConta.toFixed(2).replace(".","."));
console.log(tituloDeEleitor);
console.log(dataNascimento.toLocaleDateString("pt-BR"));
