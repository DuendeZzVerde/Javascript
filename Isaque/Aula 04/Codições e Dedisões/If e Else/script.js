let horario =  prompt("Digite a hora do dia");

horario = parseInt(horario);

if(horario < 12){
    alert("Bom dia");
}
else if(horario >= 12 && horario < 18){
    alert("Boa tarde");
}

else if(horario >= 18 && horario <= 24){
    alert("Boa noite");
}
else{
    alert("Opção inválida");
}

const nota1 = parseFloat(prompt("Digite sua 1 nota"));
const nota2 = parseFloat(prompt("Digite sua 2 nota"));
const nota3 = parseFloat(prompt("Digite sua 3 nota"));
const nota4 = parseFloat(prompt("Digite sua 4 nota"));

//calcular a media
const media = (nota1 + nota2 + nota3 + nota4) /4
//mostrar a sitaução;
alert("Sua média foi de " + media);
if (condição){
    //instrução
}
else if(condição){
    //instrução
}
else{
    //insrtução
}

//aprovado = media >=7 -> if
//recuperação = entre 4 e 7 -> else if
//reprovado = media < 4 -> else