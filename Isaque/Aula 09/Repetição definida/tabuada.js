// solicitar ao usuario um valor e calcular a tabuada desse valor, ex.:

/* numero = 10;

10 x 1 = 10
10 x 2 = 20
...
10 x 10 = 100*/

// n x i = a

let numero = prompt("Digite um número e será calculado a tabuada.");
numero = parseInt(numero);

for(let i = 1; i <= 10; i++){
   /* let resultado =  numero * 1;
    alert(numero + " x " + i + " = " + resultado); */
    alert(`${numero} X ${i} = ${numero * 1}`) /*;${resultado}*/

}