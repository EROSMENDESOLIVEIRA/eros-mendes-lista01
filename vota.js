let nome = "Eros";
let idade = 23;

function verificarVoto(nome, idade) {
    if (idade >= 16) {
        console.log(nome + ", você poderá votar este ano.");
    } else {
        console.log(nome + ", você não poderá votar este ano.");
    }
}
verificarVoto(nome, idade);
