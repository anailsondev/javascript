// ============================================================
// DESAFIO 08 — SAUDAÇÃO E LIMPEZA DO FORMULÁRIO
// Conteúdo: DOM, input, click, textContent e alteração de estilo.
// ============================================================

// EXEMPLO 01 — Mostrar saudação e limpar o campo
// Objetivo: acompanhar o texto digitado, mostrar uma saudação
// ao clicar no botão e limpar o formulário.

/*
const titulo = document.getElementById("titulo")
const nome = document.getElementById("nome")
const resultado = document.getElementById("resultado")
const botao = document.getElementById("botao")
const limpar = document.getElementById("limpar")

nome.addEventListener("input", function () {
    resultado.textContent = nome.value
})

botao.addEventListener("click", function () {
    const nomeDigitado = nome.value.trim()

    if (nomeDigitado === "") {
        resultado.textContent = "Digite seu nome primeiro."
        return
    }

    resultado.textContent = `Olá, ${nomeDigitado}! Seja bem-vindo!`
    titulo.style.color = "blue"
})

limpar.addEventListener("click", function () {
    nome.value = ""
    resultado.textContent = "Aguardando seu nome..."
    titulo.style.color = "black"
})
*/
