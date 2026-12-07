// ============================================================
// AULA 14 — LAÇOS DO-WHILE E FOR
// Conteúdo: repetição com do-while e for.
// ============================================================

// EXEMPLO 01 — Repetição com do-while
// Objetivo: executar o bloco antes de verificar a condição.

/*
let contador = 10

do {
    console.log(contador)
    contador--
} while (contador >= 1)
*/

// EXEMPLO 02 — Repetição com for
// Objetivo: reunir inicialização, condição e atualização no for.

/*
for (let contador = 10; contador >= 1; contador--) {
    console.log(contador)
}
*/

// EXEMPLO 03 — Tabuada
// Objetivo: mostrar a tabuada do número escolhido.

/*
const tabuada = 5

for (let multiplicador = 1; multiplicador <= 10; multiplicador++) {
    console.log(`${tabuada} x ${multiplicador} = ${tabuada * multiplicador}`)
}
*/

// EXEMPLO 04 — Somar números de 1 até 5
// Objetivo: acumular os valores utilizando for.

/*
let soma = 0

for (let i = 1; i <= 5; i++) {
    soma += i
}

console.log("Soma:", soma)
*/

// EXEMPLO 05 — Mostrar números pares de 2 até 20
// Objetivo: incrementar o contador de dois em dois.

/*
for (let numero = 2; numero <= 20; numero += 2) {
    console.log(numero)
}
*/
