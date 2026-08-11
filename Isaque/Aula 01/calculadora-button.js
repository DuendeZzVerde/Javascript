let n1 = 0;
let n2 = 0;

function obterDados(){
    n1 = parseFloat(prompt("Digite o numero 1:"));
    n2 = parseFloat(prompt("Digite o numero 2:"));
}

function somar(){
    obterDados();
    let soma = n1 + n2;
    // alert("A soma de " + n1 + " + " + n2 + " = " + soma);
    alert(`A soma de ${n1} + ${n2} = ${soma}`);
}

function subtrair(){
    obterDados();
    let subtrair = n1 - n2;
    alert(`A subtair de ${n1} - ${n2} = ${subtrair}`);
}

function multiplicar(){
    obterDados();
    let multiplicar = n1 * n2;
    alert(`A multiplicar de ${n1} * ${n2} = ${multiplicar}`);
}

function dividir(){
    obterDados();
    let dividir = n1 / n2;
    alert(`A dividir de ${n1} / ${n2} = ${dividir}`);
}