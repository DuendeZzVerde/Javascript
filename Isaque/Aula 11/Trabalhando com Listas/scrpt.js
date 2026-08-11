// ======================
// TRABALHANDO COM LISTAS
// ======================

let livros = ["Harry Potter", "Percy Jackson", "Senhor dos anéis", "O Hobbit"];

console.log("Nossa biblioteca: ");
console.log(livros);

// =======================================================
// join() -> transforma a lista em texto, com um separador
// =======================================================

let listaEmTexto = livros.join(" | "); //("\n")

console.log("JOIN:");
console.log(listaEmTexto);

// ========================================================
// indexOf() -> buscando um item na lista
// Retorna a posição se encontrar o item, se não retorna -1
// ========================================================

let livroBusca = "Percy Jackson";

let posicao = livros.indexOf(livroBusca);

if (posicao == -1) {
    console.log("Livro não encontrado!");
} else {
    console.log("Livro encontrado: " + livros[posicao]);   
}

// ==========================
// Procurando utilizando FOR
// ==========================

console.log("BUSCA COM FOR");

livroBusca = "O Hobbit";
let livroEncontrado = undefined;
let encontrou = false;

for(let i = 0; i < livros.length; i++){
    if(livroBusca == livros[i]){
        encontrou = true;
        livroEncontrado = livros[i];
        break;
    }
}

if (!encontrou) {
    console.log("Livro não encontrado.");
} else {
    console.log("Livro encontrado: " + livroEncontrado);
}

// Fazer um filtro com includes -> retorna um nova lista de acordo com o parametro
livros.push("Harry Potter 2");
livros.push("Harry Potter 3");

let pesquisa = "Harry";
let livrosEncontrados = [];

livros.forEach(livro => {
    livro = livro.toLocaleLowerCase();
    if(livro.includes(pesquisa.toLocaleLowerCase())){
        livrosEncontrados.push(livro);
    }
})
 
console.log("Livros que contém a palavra: " + pesquisa);
console.log(livrosEncontrados.join(", "));

// =======================================================
// slice() -> corta um pedaço da lista para uma nova lista
// =======================================================

let primeiraEstante = livros.slice(0, 3);

console.log(primeiraEstante.join(", "))

// ==============================================
// split() -> Cria uma lista a partir de um texto 
// ==============================================

let novosLivros = "O diario de um Banana, O doidão, Código da Vinci"

let novaLista = novosLivros.split(", ");
console.log(novaLista);

livros = livros.concat(novaLista);

// ===============================================
// sort() -> Ordenando a lista em ordem alfabetica
// ===============================================

console.log(livros.sort());

// Exemplo númerico

let numeros = [5, 3, 10, 8, 11, 5];
let numeroOrdenados = numeros.sort((a,b) => a-b); //((a,b) => b-a);

console.log(numeroOrdenados);
