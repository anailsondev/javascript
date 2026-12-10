/* ============================================================
   REVISAO 15 — VARIAVEIS COMPOSTAS

   Objetivo: compreender como armazenar, acessar, adicionar,
   organizar e analisar varios valores em um array.

   NESTA AULA APRENDEMOS:

   Array: estrutura que armazena varios valores em uma variavel.
   Indice: representa a posicao de cada elemento, iniciando em 0.
   length: informa a quantidade de elementos do array.
   push(): adiciona novos elementos ao final do array.
   sort(): organiza os elementos do array.
   indexOf(): procura um elemento e retorna sua posicao.
   for: percorre os elementos utilizando um contador.
   Acumulador: armazena resultados, como a soma dos valores.
   Maior e menor: podem ser encontrados comparando os elementos.
   ============================================================ */

// EXERCICIO — ANALISE DE NOTAS DOS ESTUDANTES

let notas = [7, 8, 6, 9]

notas.push(10)

let soma = 0
let maior = notas[0]
let menor = notas[0]

for (let i = 0; i < notas.length; i++) {
    soma += notas[i]

    if (notas[i] > maior) {
        maior = notas[i]
    }

    if (notas[i] < menor) {
        menor = notas[i]
    }
}

let media = soma / notas.length

notas.sort((a, b) => a - b)

console.log("Notas organizadas:", notas)
console.log("Primeira nota:", notas[0])
console.log("Quantidade de notas:", notas.length)
console.log("Soma das notas:", soma)
console.log("Media:", media)
console.log("Maior nota:", maior)
console.log("Menor nota:", menor)
console.log("Posicao da nota 9:", notas.indexOf(9))
