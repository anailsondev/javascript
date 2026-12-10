// ============================================================
// REVISAO 09 — DOM E SELETORES
//
// Nesta aula aprendemos:
//
// DOM: permite acessar e modificar elementos HTML.
// getElementById(): seleciona pelo ID.
// getElementsByTagName(): seleciona pela tag.
// getElementsByName(): seleciona pelo atributo name.
// getElementsByClassName(): seleciona pela classe.
// querySelector(): seleciona o primeiro elemento correspondente.
// querySelectorAll(): seleciona todos os elementos correspondentes.
// textContent: altera o conteudo textual.
// innerHTML: permite inserir conteudo HTML.
// style: permite alterar estilos pelo JavaScript.
// ============================================================

const titulo = document.getElementById("titulo")
const paragrafos = document.getElementsByTagName("p")
const campoUsuario = document.getElementsByName("usuario")
const textos = document.getElementsByClassName("texto")
const primeiroTexto = document.querySelector(".texto")
const todosTextos = document.querySelectorAll(".texto")
const resultado = document.getElementById("resultado")

titulo.textContent = "Minha apresentacao com JavaScript"
paragrafos[0].textContent = "Estou estudando desenvolvimento web."
campoUsuario[0].value = "Anailson DJB"
textos[1].textContent = "Este paragrafo foi selecionado pela classe."
primeiroTexto.style.color = "blue"
todosTextos[1].style.fontWeight = "bold"
resultado.innerHTML = "Aprendendo <strong>DOM</strong> com JavaScript!"
