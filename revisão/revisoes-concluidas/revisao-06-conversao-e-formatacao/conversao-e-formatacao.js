// ============================================================
// REVISAO 06 — CONVERSAO E FORMATACAO
// Conteudo: Number(), parseInt(), parseFloat(), String() e
// toLocaleString().
// ============================================================

// EXEMPLO 01 — Receber dados e calcular uma compra
// Objetivo: converter as respostas do prompt e calcular o total.

/*
const produto = window.prompt("Qual e o nome do produto?")
const preco = Number(window.prompt("Qual e o preco do produto?"))
const quantidade = Number.parseInt(window.prompt("Qual e a quantidade?"))
const peso = Number.parseFloat(window.prompt("Qual e o peso do produto?"))

const total = preco * quantidade

const precoFormatado = preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
})

const totalFormatado = total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
})

window.alert(`
Produto: ${produto}
Preco: ${precoFormatado}
Quantidade: ${quantidade}
Peso: ${peso}
Total da compra: ${totalFormatado}
`)

console.log(`
Produto: ${produto}
Preco: ${precoFormatado}
Quantidade: ${quantidade}
Peso: ${peso}
Total da compra: ${totalFormatado}
`)
*/

// EXEMPLO 02 — Converter numero em texto
// Objetivo: converter uma idade para string e conferir o resultado.

/*
const idade = 21
const idadeTexto = String(idade)

console.log(idadeTexto)
console.log(typeof idadeTexto)
*/

// CONCEITOS IMPORTANTES
// Number() converte um valor para numero.
// Number.parseInt() converte para numero inteiro.
// Number.parseFloat() converte para numero decimal.
// String() converte um valor para texto.
// toLocaleString() formata um valor conforme a localidade.
