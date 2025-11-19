let numeroSecreto;
let tentativasMax = 10;
let tentativasRestantes;

function comecarJogo() {

    // Mostrar regras
    document.getElementById("regrasJogo").innerText = `
🎮 Regras do Jogo: Adivinhe o Número

O objetivo do jogo é descobrir um número secreto entre 1 e 100.
Você terá 10 tentativas para acertar.
Você receberá dicas de "maior" ou "menor".
Se as tentativas chegarem a 0, o número secreto será revelado.
`;

    // Reiniciar tentativas e número secreto
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativasRestantes = tentativasMax;

    document.getElementById("resultado").innerText =
        "O jogo começou! Faça seu palpite.";
}

function compararNumeros() {

    let palpite = Number(document.getElementById("palpite").value);

    if (!palpite) {
        document.getElementById("resultado").innerText =
            "Digite um número válido!";
        return;
    }

    tentativasRestantes--;

    if (palpite === numeroSecreto) {
        document.getElementById("resultado").innerText =
            ` Você acertou! O número secreto era ${numeroSecreto}.`;
        return;
    }

    if (tentativasRestantes <= 0) {
        document.getElementById("resultado").innerText =
            ` Acabaram as tentativas! O número secreto era ${numeroSecreto}. Reinicie o jogo para jogar novamente.`;
        return;

    }

    if (palpite < numeroSecreto) {
        document.getElementById("resultado").innerText =
            `O número é MAIOR. Tentativas restantes: ${tentativasRestantes}`;
    } else {
        document.getElementById("resultado").innerText =
            `O número é MENOR. Tentativas restantes: ${tentativasRestantes}`;
    }


}
