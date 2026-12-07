// ============================================================
// AULA 13 — LAÇO WHILE
// Conteúdo: repetição com while, contadores, soma e paridade.
// ============================================================

// EXEMPLO 01 — Contar de 1 até 5
// Objetivo: repetir enquanto o contador for menor ou igual a 5.

/*
let contador = 1

while (contador <= 5) {
    console.log(contador)
    contador++
}
*/

// EXEMPLO 02 — Contar de 10 até 1
// Objetivo: utilizar o contador em ordem decrescente.

/*
let contador = 10

while (contador >= 1) {
    console.log(contador)
    contador--
}
*/

// EXEMPLO 03 — Somar números de 1 até 5
// Objetivo: acumular os valores durante as repetições.

/*
let contador = 1
let soma = 0

while (contador <= 5) {
    soma += contador
    contador++
}

console.log("Soma:", soma)
*/

// EXEMPLO 04 — Mostrar números pares até 10
// Objetivo: iniciar em 2 e avançar de dois em dois.

/*
let numero = 2

while (numero <= 10) {
    console.log(numero)
    numero += 2
}
*/

// EXEMPLO 05 — Mostrar números ímpares até 10
// Objetivo: iniciar em 1 e avançar de dois em dois.

/*
let impar = 1

while (impar <= 10) {
    console.log(impar)
    impar += 2
}
*/

// EXEMPLO 06 — Identificar números pares e ímpares
// Objetivo: utilizar o resto da divisão para classificar cada número.

/*
let numero = 1

while (numero <= 10) {
    if (numero % 2 === 0) {
        console.log(`Número par: ${numero}`)
    } else {
        console.log(`Número ímpar: ${numero}`)
    }

    numero++
}
*/
