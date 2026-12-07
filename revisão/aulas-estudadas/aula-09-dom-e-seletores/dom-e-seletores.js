// ============================================================
// AULA 09 — DOM: SELEÇÃO E ALTERAÇÃO DE ELEMENTOS
// Conteúdo: getElementById(), seletores, textContent e innerHTML.
// ============================================================

// EXEMPLO 01 — Selecionar pelo ID
// Objetivo: encontrar o título e alterar seu texto.

/*
const titulo = document.getElementById("titulo")
titulo.textContent = "Estou aprendendo DOM!"
*/

// EXEMPLO 02 — Selecionar pela tag
// Objetivo: encontrar os parágrafos e alterar o primeiro.

/*
const paragrafos = document.getElementsByTagName("p")
paragrafos[0].textContent = "Primeiro parágrafo alterado."
*/

// EXEMPLO 03 — Selecionar pelo atributo name
// Objetivo: encontrar o campo e preencher seu valor.

/*
const campoUsuario = document.getElementsByName("usuario")
campoUsuario[0].value = "JavaScript"
*/

// EXEMPLO 04 — Selecionar pela classe
// Objetivo: encontrar o primeiro elemento com a classe texto.

/*
const paragrafosTexto = document.getElementsByClassName("texto")
paragrafosTexto[0].textContent = "Conteúdo alterado pela classe."
*/

// EXEMPLO 05 — Utilizar querySelector()
// Objetivo: selecionar o primeiro elemento que corresponde ao seletor.

/*
const primeiroTexto = document.querySelector(".texto")
primeiroTexto.textContent = "Selecionado com querySelector()."
*/

// EXEMPLO 06 — Utilizar querySelectorAll()
// Objetivo: selecionar todos os elementos e alterar o segundo.

/*
const textos = document.querySelectorAll(".texto")
textos[1].textContent = "Segundo elemento alterado."
*/

// EXEMPLO 07 — Diferença entre textContent e innerHTML
// Objetivo: comparar texto simples com a interpretação de HTML.

/*
const resultado = document.getElementById("resultado")
resultado.textContent = "Aprendendo DOM!"
resultado.innerHTML = "Aprendendo <strong>DOM</strong>!"
*/

// EXEMPLO 08 — Alterar o estilo pelo JavaScript
// Objetivo: modificar a cor do título.

/*
const titulo = document.getElementById("titulo")
titulo.style.color = "blue"
*/
