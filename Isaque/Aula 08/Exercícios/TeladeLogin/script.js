const usuarioCorreto = "tech";
const senhaCorreta = "1234";
let estaCorreto = false;
let tentativas = 0;

// verificar se usuario e senha esta correta

// caso não esteja correto, o usuario terá 4 tentativas até acertar. caso não acerte, a conta será bloqueada

function veriicarUsuario() {
    const usuario = document.getElementById("user").value;
    const senha = document.getElementById("passaword").value;
    do{
        if (usuarioCorreto == usuario.toLowerCase() && senhaCorreta == senha) {
            estaCorreto = true;
            alert("Seja bem-vindo " + usuario);
        } else {
            tentativas++;
            alert("Usuario ou senha incorreto!");
            if (tentativas >= 4) {
                alert("Conta bloqueada!");
            }
        }
    }while(!estaCorreto && tentativas < 4);
}