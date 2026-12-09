// ============================================================
// AULA 15 — VARIÁVEIS COMPOSTAS
// Conteúdo: arrays, índices, métodos e análise de elementos.
// ============================================================

// EXEMPLO 01 — CRIANDO UM ARRAY
// Objetivo: armazenar vários valores em uma única variável.
// Explicação: um array guarda uma sequência de elementos.

/*
let frutas = ["Maçã", "Banana", "Uva", "Laranja", "Morango"]

console.log(frutas)
*/

// EXEMPLO 02 — ACESSANDO POSIÇÕES E UTILIZANDO LENGTH
// Objetivo: acessar elementos específicos do array.
// Explicação: os índices começam em 0. A propriedade length
// informa a quantidade de elementos; por isso, o último índice
// é length - 1.

/*
let frutas = ["Banana", "Uva", "Laranja", "Maçã", "Morango"]

console.log(frutas[0])
console.log(frutas[frutas.length - 1])
*/

// EXEMPLO 03 — ADICIONANDO ELEMENTOS COM PUSH()
// Objetivo: adicionar novos elementos ao final do array.
// Explicação: push() permite inserir um ou mais valores.

/*
let numeros = [10, 20, 30]

numeros.push(40, 50)

console.log(numeros)
*/

// EXEMPLO 04 — ORGANIZANDO ELEMENTOS COM SORT()
// Objetivo: organizar os números em ordem crescente.
// Explicação: o comparador (a, b) => a - b define a ordem
// numérica, evitando a ordenação padrão por texto.

/*
let valores = [40, 10, 30, 5, 20]

valores.sort((a, b) => a - b)

console.log(valores)
*/

// EXEMPLO 05 — PESQUISANDO COM INDEXOF()
// Objetivo: encontrar a posição de um elemento no array.
// Explicação: indexOf() retorna o índice quando encontra o valor.
// Se não encontrar, retorna -1.

/*
let nomes = ["Ana", "Carlos", "Maria", "Pedro"]

console.log(nomes.indexOf("Maria"))
console.log(nomes.indexOf("João"))
*/

// EXEMPLO 06 — CALCULANDO SOMA E MÉDIA
// Objetivo: somar os valores do array e calcular a média.
// Explicação: o laço percorre cada posição e acumula os valores
// na variável soma. Depois, divide a soma pela quantidade
// de elementos, obtida com length.

/*
let notas = [7, 8, 6, 9]
let soma = 0

for (let i = 0; i < notas.length; i++) {
    soma += notas[i]
}

let media = soma / notas.length

console.log("Soma:", soma)
console.log("Média:", media)
*/

// EXEMPLO 07 — IDENTIFICANDO O MAIOR E O MENOR VALOR
// Objetivo: encontrar o maior e o menor número do array.
// Explicação: maior e menor começam com o primeiro elemento.
// O laço compara cada valor com essas variáveis e atualiza
// quando encontra um número maior ou menor, respectivamente.

let numeros = [15, 8, 25, 3, 12]
let maior = numeros[0]
let menor = numeros[0]

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > maior) {
        maior = numeros[i]
    }

    if (numeros[i] < menor) {
        menor = numeros[i]
    }
}

console.log("Maior:", maior)
console.log("Menor:", menor)
