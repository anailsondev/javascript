// ============================================================
// REVISAO 13 — LACO WHILE
// Conteudo: while, contador, acumulador e operador %.
// ============================================================

// NESTA AULA APRENDEMOS
// while: repete um bloco enquanto a condicao for verdadeira.
// Contador: variavel usada para acompanhar a quantidade de repeticoes.
// Acumulador: variavel que guarda um resultado atualizado a cada repeticao.
// Operador %: retorna o resto da divisao e pode identificar numeros pares.

// EXERCICIO — Analisar os numeros de 1 a 10
// Mostre cada numero, classifique-o como par ou impar,
// conte os pares e calcule a soma de todos os numeros.

let numero = 1
let quantidadePares = 0
let soma = 0

while (numero <= 10) {
    console.log("Numero: " + numero)

    if (numero % 2 === 0) {
        console.log("Classificacao: Par")
        quantidadePares++
    } else {
        console.log("Classificacao: Impar")
    }

    soma += numero
    numero++
}

console.log("Quantidade de numeros pares: " + quantidadePares)
console.log("Soma dos numeros: " + soma)
