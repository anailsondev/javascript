// ============================================================
// REVISAO 10 — EVENTOS DOM
// Conteudo: addEventListener() e eventos de mouse e teclado.
// ============================================================

// EXEMPLO 01 — Evento mouseenter
// Objetivo: executar uma funcao quando o mouse entrar na area.

/*
const area = document.getElementById("area")

area.addEventListener("mouseenter", function () {
    area.textContent = "Voce entrou na area!"
})
*/

// EXEMPLO 02 — Evento click
// Objetivo: alterar o texto quando a area receber um clique.

/*
const area = document.getElementById("area")

area.addEventListener("click", function () {
    area.textContent = "Voce clicou!"
})
*/

// EXEMPLO 03 — Evento mouseout
// Objetivo: detectar quando o mouse sair da area.

/*
const area = document.getElementById("area")

area.addEventListener("mouseout", function () {
    area.textContent = "Voce saiu da area!"
})
*/

// EXEMPLO 04 — Evento mousemove
// Objetivo: detectar o movimento do mouse sobre a area.

/*
const area = document.getElementById("area")

area.addEventListener("mousemove", function () {
    area.textContent = "Voce moveu o mouse!"
})
*/

// EXEMPLO 05 — Eventos mousedown e mouseup
// Objetivo: detectar quando o botao do mouse e pressionado e solto.

/*
const area = document.getElementById("area")

area.addEventListener("mousedown", function () {
    area.textContent = "Voce pressionou o botao do mouse!"
})

area.addEventListener("mouseup", function () {
    area.textContent = "Voce soltou o botao do mouse!"
})
*/

// EXEMPLO 06 — Evento keydown
// Objetivo: detectar quando uma tecla e pressionada.

/*
document.addEventListener("keydown", function () {
    const area = document.getElementById("area")
    area.textContent = "Uma tecla foi pressionada!"
})
*/

// CONCEITO IMPORTANTE
// addEventListener() registra uma funcao para ser executada
// quando determinado evento acontece.
// Ative um exemplo por vez para observar cada evento.
