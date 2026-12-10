// ============================================================
// REVISAO 14 — LACOS DO WHILE E FOR
// Conteudo: do while, for, contador e acumulador.
// ============================================================

// NESTA AULA APRENDEMOS
// do while: executa o bloco pelo menos uma vez e depois verifica a condicao.
// for: organiza inicializacao, condicao e atualizacao do contador.
// Contador: controla quantas vezes o laco sera executado.
// Acumulador: soma valores durante as repeticoes.

// EXERCICIO — Contagem, tabuada e soma
// Faça uma contagem regressiva, mostre a tabuada escolhida
// e calcule a soma dos numeros de 1 ate 5.

let contagem = 5

do {
    console.log(contagem)
    contagem--
} while (contagem >= 1)

const numero = Number(prompt("Digite um numero para ver a tabuada:"))

for (let multiplicador = 1; multiplicador <= 10; multiplicador++) {
    console.log(numero + " x " + multiplicador + " = " + numero * multiplicador)
}

let soma = 0

for (let valor = 1; valor <= 5; valor++) {
    soma += valor
}

console.log("Soma de 1 ate 5: " + soma)

for (let par = 2; par <= 20; par += 2) {
    console.log("Numero par: " + par)
}
