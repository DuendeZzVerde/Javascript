function enviarMensagem(){
    const respostaCorreta = "tech4fm é show";
    let estaCorreto = false;
    let mensagem = "";
    do{
        mensagem = prompt("Digite sua mensagem");
        if (mensagem.toLowerCase() == respostaCorreta){
            alert("Parebéns! Ganhou uma camiseta!");
            estaCorreto = true;
        } else{
            alert("Não foi dessa vez!");
        }
    } while (!estaCorreto);
}

enviarMensagem();