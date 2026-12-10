// ============================================================
// REVISAO 10 — EVENTOS E ENTRADA DE TEXTO
//
// Nesta aula aprendemos:
//
// addEventListener(): registra eventos nos elementos.
// click: detecta o clique.
// mouseenter: detecta a entrada do mouse.
// mouseout: detecta a saida do mouse.
// mousemove: detecta o movimento do mouse.
// mousedown: detecta quando o botao do mouse e pressionado.
// mouseup: detecta quando o botao do mouse e solto.
// input: detecta alteracoes no campo de texto.
// keydown: detecta quando uma tecla e pressionada.
// keyup: detecta quando uma tecla e solta.
// ============================================================

const area = document.getElementById("area")
const campoNome = document.getElementById("nome")
const resultado = document.getElementById("resultado")
const botaoLimpar = document.getElementById("botaoLimpar")
const campoTeclado = document.getElementById("campoTeclado")

area.addEventListener("mouseenter", function () {
    area.textContent = "Voce entrou na area!"
})

area.addEventListener("click", function () {
    area.textContent = "Voce clicou!"
})

area.addEventListener("mouseout", function () {
    area.textContent = "Voce saiu da area!"
})

area.addEventListener("mousemove", function () {
    console.log("Voce moveu o mouse!")
})

area.addEventListener("mousedown", function () {
    area.textContent = "Botao do mouse pressionado!"
})

area.addEventListener("mouseup", function () {
    area.textContent = "Botao do mouse solto!"
})

campoNome.addEventListener("input", function () {
    resultado.textContent = campoNome.value
})

campoTeclado.addEventListener("keydown", function () {
    console.log("Uma tecla foi pressionada!")
})

campoTeclado.addEventListener("keyup", function () {
    console.log("Uma tecla foi solta!")
})

botaoLimpar.addEventListener("click", function () {
    campoNome.value = ""
    resultado.textContent = "Seu nome aparecera aqui."
})
