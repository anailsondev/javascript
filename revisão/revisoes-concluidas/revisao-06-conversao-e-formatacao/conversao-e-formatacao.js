// ============================================================
// REVISAO 06 — CONVERSAO E FORMATACAO
//
// Nesta aula aprendemos:
//
// Number(): converte um valor para numero.
// Number.parseInt(): converte para numero inteiro.
// Number.parseFloat(): converte para numero decimal.
// String(): converte um valor para texto.
// toLocaleString(): formata valores conforme a localidade.
// style: "currency" e currency: "BRL": formatam valores em reais.
// ============================================================

const produto = window.prompt("Qual e o nome do produto?")
const preco = Number(window.prompt("Qual e o preco do produto?"))
const quantidade = Number.parseInt(window.prompt("Quantas unidades deseja comprar?"))
const peso = Number.parseFloat(window.prompt("Qual e o peso do produto em kg?"))

const total = preco * quantidade
const produtoTexto = String(produto)

const precoFormatado = preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
})

const totalFormatado = total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
})

window.alert(
    `Produto: ${produtoTexto}
Preco unitario: ${precoFormatado}
Quantidade: ${quantidade}
Peso: ${peso} kg
Total da compra: ${totalFormatado}`
)

console.log("Produto:", produtoTexto)
console.log("Preco unitario:", precoFormatado)
console.log("Quantidade:", quantidade)
console.log("Peso:", peso)
console.log("Total da compra:", totalFormatado)
