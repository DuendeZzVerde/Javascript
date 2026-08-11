// =========================
// FUNÇÕES E BIBLIOTECA MATH
// =========================

// Math.round() -> AREDONDAR

const nota = 7.8;
const notaArredondada = Math.round(nota);

console.log(notaArredondada);

// Math.trunc() -> corta as casas decimais

const notaInteira = Math.trunc(nota);

console.log(notaInteira);

// Math.random() -> sorteia um valor aleatorio entre 0 a 1

console.log("random");
console.log(Math.random());

// Sorteio de aluno

const alunos = ["Isaque, Alana, Pedro"];

const sorteio = Math.random();
const posicaoSorteada = sorteio * alunos.length;

console.log("Posição Sorteada:"  + posicaoSorteada);

console.log("Aluno sorteado:" + alunos[Math.trunc(posicaoSorteada)]);
// ===================
// FUNÇÕES PARA STRING
// ===================

const email = "tech4me@gmail.com"

// Includes -> verfica se possui algum caractere

const contamArroba = email.includes("@");

console.log(contamArroba);

// endsWith -> termina com

const terminaCom = email.endsWith(".com");

console.log(terminaCom);

const iniciaComMaiuscula = email.toLowerCase().startsWith("a");
