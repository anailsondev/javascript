// ============================================================
// AULA 06 — CONVERSÃO DE TIPOS
// Conteúdo: Number(), String(), parseInt(), parseFloat() e
// formatação de números.
// ============================================================

// EXEMPLO 01 — Converter respostas do prompt para números
// Objetivo: calcular o valor de uma compra.

/*
const preco = Number(window.prompt("Qual é o preço do produto?"))
const quantidade = Number(window.prompt("Quantas unidades são?"))
const total = preco * quantidade

window.alert(`O valor total é R$ ${total}`)
*/

// EXEMPLO 02 — Converter um número para texto
// Objetivo: transformar um valor numérico em string.

/*
const preco = 50
const precoTexto = String(preco)

console.log(precoTexto)
console.log(typeof precoTexto)
*/

// EXEMPLO 03 — Converter para número inteiro
// Objetivo: utilizar parseInt() para obter a parte inteira.

/*
const preco = Number.parseInt("49.90")

console.log(preco)
console.log(typeof preco)
*/

// EXEMPLO 04 — Converter para número decimal
// Objetivo: utilizar parseFloat() para manter as casas decimais.

/*
const preco = Number.parseFloat("49.90")

console.log(preco)
console.log(typeof preco)
*/

// EXEMPLO 05 — Converter um valor decimal informado
// Objetivo: utilizar parseFloat() para converter o peso digitado.

/*
const peso = Number.parseFloat(window.prompt("Qual é o peso do produto?"))
console.log(peso)
*/

// EXEMPLO 06 — Formatar um valor como moeda brasileira
// Objetivo: utilizar toLocaleString() para exibir reais.

/*
const total = 129.9
const totalFormatado = total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
})

console.log(`Total da compra: ${totalFormatado}`)
*/

// Observação: parseInt("39.90") retorna 39, pois descarta
// a parte decimal. Para preservar as casas decimais, use parseFloat().
