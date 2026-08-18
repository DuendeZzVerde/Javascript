// Listas e Objetos

class Aluno{
    constructor(nome, notas){
        this.nome = nome;
        this.notas = notas;
    }
}

let = alunos = []

//CROD -> CREATE READ UPDATE DELETE

let aluno = new Aluno("Isaque", [7, 5, 4, 5, 8 ,]);

alunos.push(aluno);
alunos.push(new Aluno("Michael Jackson", [6,9,10,9]));
alunos.push(new Aluno("Matheus Vasco3", [10,9,10,9]));

let nomeBusca = "Matheus Vasco3";

alunos.forEach(aluno => {
    if (nomeBusca == aluno.nome) {
        let bimestre = 4;
        let novaNota = 10 
        aluno.notas[bimestre - 1] = novaNota;
        console.log("Nova nota definida com sucesso");
        return;
    }
    
})
//READ
alunos.forEach(aluno => console.log(aluno.nome + " " + aluno.notas[3]));

//REMOVE    
let alunoRemove = "Matheus vasco";
//REMOVE
alunos.forEach(aluno => {
    if(aluno.nome == alunoRemove){
        removerAluno(aluno);
        return;
    }
    
});
//REMOVE
alunos.forEach(aluno => console.log(aluno.nome + " " + aluno.notas[3]));



function removerAluno(aluno){
    let posicao = alunos.IndexOf(aluno);
    if (posicao == -1) {
        console.log("Aluno não encontrado");
    }else{
        alunos.spl
    }

}