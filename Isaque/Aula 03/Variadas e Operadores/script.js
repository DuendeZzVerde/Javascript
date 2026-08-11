const idade = 67;
const tituloEleitor = true;
const PossoVotar = (idade >= 16) && tituloEleitor; //Conectivo do E (uma das duas precisam ser verdadeiras)

console.log("Posso votar?" + PossoVotar);

const data = new Date();
const hoje = data.getDay();
const FinalDeSemana = hoje == 0 || hoje == 6; //Conectivo do ou (uma das duas precisam ser verdadeiras)

console.log("é final de semana?" + FinalDeSemana);

const n6 = 6;

const s6 = "6"

const igual = "n6" === s6;

console.log(igual)