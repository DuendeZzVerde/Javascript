// Objetos -> JSON (Javascript Object Notation)

// let imdentificador = {
//     atributo: "valor fo atributo",
//     Outroatributo: valor do outro atributo
// }

// nome
// idade
// cpf

let pessoa = { 
    nome: "Isaque",
    idade: 17,
    cpf: "112",

    toString(){
        console.log(`Nome: ${this.nome}, Idade:${this.idade}`);
    }

}

pessoa.toString();
let pessoa2 = pessoa;
pessoa2.nome = "Luan";
pessoa.toString();

// modelo -> class

class Usuario{
    constructor(nome, idade, cpf, email, senha){
        this.nome = nome;
        this.idade = idade;
        this.cpf = cpf;
        this.email = email;
        this.senha = senha;
    }

    autenticar(email, senha){
        if(this.email === email && this.senha === senha){
            return true;
        } else{
            return false;
        }

    }
     indentificador(){
            return `Nome: ${this.nome}, idade: ${this.idade}`;
    }
}

// instanciar -> criar um enderaçamento de memoria

let usuario = new Usuario("Isaque", 17, "112", "simpsonsgamers67@.com", "6741");

console.log(usuario.indentificador());

let email = "bartgamers69@.com"
let senha = "6741"

if (usuario.autenticar(email, senha)) {
    console.log("Usuario autenticado!");
} else {
    console.log("Usuario não autenticado")
}
