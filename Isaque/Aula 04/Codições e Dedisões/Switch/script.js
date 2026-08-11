const poderEscolhido = prompt("Escolha o seu poder: Fogo, Água, Terra, Ar e Eléctrico");

switch(poderEscolhido.toLocaleLowerCase().trim()){
        case"fogo":
        alert("Pode de Fogo lançado, Dano 67");
        break;

        case"agua":
        alert("Pode de Agua lançado, Dano 33");
        break;

        case"terra":
        alert("Pode de Terra lançado, Dano 41");
        break;

        case"ar":
        alert("Pode de Ar lançado, Dano 24");
        break;

        case"electrico":
        alert("Pode de Electrico lançado, Dano 61");
        break;

    default:
    alert("Esse poder não existe!");
    break;
}