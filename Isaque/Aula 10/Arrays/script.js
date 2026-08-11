// Array ou Vetor

// criação
// const nomes = new Array(5);
const nomes = [];
let posicoesCadastradas = 0;

// atribuir valores desde a primeira posição
function cadastrarArray(){
    nomes[posiçõCadastradas] = prompt("Digite um nome:");
    posicoesCadastradas++;
}

function exibirArray() {
    // for(let i = 0; 1 < posicoesCadastradas; i++){
    //     alert(nomes[i]);
    // }
    let;
    for(let i = 0 < posicoesCadastradas; i++){
        nomesExibir 
    }
    alert("Nomes cadastrados: " + nomesExibir);
}

// Arraylist

let listaNomes = [Thiago, Daniel, Isaque, Miguel, Joaquim]

function cadastrar(){
    listaNomes.push(prompt("Digite um nome"));
    alert("Possuem " + listaNomes.length + " cadastrados");
}

function exibir() {
    // for(let i = 0; i < listaNomes.length; i++){
    //     alert(listaNomes[i]);
    // }

    // listaNomes.forEach(nome => console.log(nome));
    // listaNomes.forEach(nome => {
    //     let nomeExibir = "Nome: " + nome;
    //     console.log(nomeExibir)
    
    listaNomes.forEach(nome => alert(nome));
    
    }