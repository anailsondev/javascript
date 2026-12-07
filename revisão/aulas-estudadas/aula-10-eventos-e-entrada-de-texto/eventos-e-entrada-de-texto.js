// ============================================================
// AULA 10 — EVENTOS E ENTRADA DE TEXTO
// Conteúdo: addEventListener(), click, mouse, input, keydown e keyup.
// ============================================================

// EXEMPLO 01 — Evento de clique
// Objetivo: alterar uma mensagem ao clicar no botão.

/*
const botao = document.getElementById("botaoClique")
const mensagem = document.getElementById("mensagemClique")

botao.addEventListener("click", function () {
    mensagem.textContent = "Você clicou no botão!"
})
*/

// EXEMPLO 02 — Eventos do mouse
// Objetivo: mudar a cor do texto quando o mouse entra e sai.

/*
const textoMouse = document.getElementById("textoMouse")

textoMouse.addEventListener("mouseenter", function () {
    textoMouse.style.color = "blue"
})

textoMouse.addEventListener("mouseout", function () {
    textoMouse.style.color = "black"
})
*/

// EXEMPLO 03 — Evento input
// Objetivo: mostrar na página o texto digitado no campo.

/*
const campoEntrada = document.getElementById("campoEntrada")
const resultadoEntrada = document.getElementById("resultadoEntrada")

campoEntrada.addEventListener("input", function () {
    resultadoEntrada.textContent = campoEntrada.value
})
*/

// EXEMPLO 04 — Evento keydown
// Objetivo: informar quando uma tecla é pressionada no campo.

/*
const campoTeclado = document.getElementById("campoTeclado")

campoTeclado.addEventListener("keydown", function () {
    console.log("Uma tecla foi pressionada!")
})
*/

// EXEMPLO 05 — Evento keyup
// Objetivo: informar quando uma tecla é solta no campo.

/*
const campoTeclado = document.getElementById("campoTeclado")

campoTeclado.addEventListener("keyup", function () {
    console.log("Uma tecla foi solta!")
})
*/

// EXEMPLO 06 — Entrada de texto e botão limpar
// Objetivo: exibir o nome digitado e limpar o campo e o resultado.

/*
const nome = document.getElementById("nome")
const resultado = document.getElementById("resultado")
const botaoLimpar = document.getElementById("botaoLimpar")

nome.addEventListener("input", function () {
    resultado.textContent = nome.value
})

botaoLimpar.addEventListener("click", function () {
    nome.value = ""
    resultado.textContent = "Seu nome aparecerá aqui."
})
*/

// EXEMPLO 07 — Evento mousemove
// Objetivo: detectar o movimento do mouse sobre o texto.

/*
const textoMouse = document.getElementById("textoMouse")

textoMouse.addEventListener("mousemove", function () {
    console.log("O mouse está se movimentando sobre o texto.")
})
*/

// EXEMPLO 08 — Eventos mousedown e mouseup
// Objetivo: identificar quando o botão do mouse é pressionado e solto.

/*
const textoMouse = document.getElementById("textoMouse")

textoMouse.addEventListener("mousedown", function () {
    console.log("Botão do mouse pressionado.")
})

textoMouse.addEventListener("mouseup", function () {
    console.log("Botão do mouse solto.")
})
*/

// Observação: ative um exemplo por vez para evitar conflitos entre testes.
