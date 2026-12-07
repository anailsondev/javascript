// ============================================================
// REVISAO 09 — DOM E SELETORES
// Conteudo: selecionar elementos HTML e alterar conteudo e estilo.
// ============================================================

// EXEMPLO 01 — Selecionar pelo ID
// Objetivo: localizar um elemento pelo atributo id e alterar o texto.

/*
const titulo = document.getElementById("titulo")
titulo.textContent = "Hello World"
*/

// EXEMPLO 02 — Selecionar pela tag
// Objetivo: localizar os paragrafos e alterar o primeiro.

/*
const paragrafos = document.getElementsByTagName("p")
paragrafos[0].textContent = "Descricao"
*/

// EXEMPLO 03 — Selecionar pelo atributo name
// Objetivo: localizar um campo pelo atributo name e alterar seu valor.

/*
const camposUsuario = document.getElementsByName("usuario")
camposUsuario[0].value = "JavaScript"
*/

// EXEMPLO 04 — Selecionar pela classe
// Objetivo: localizar elementos pela classe produto.

/*
const produtos = document.getElementsByClassName("produto")
produtos[0].textContent = "Produto atualizado"
*/

// EXEMPLO 05 — Utilizar querySelector()
// Objetivo: selecionar o primeiro elemento que corresponde ao seletor.

/*
const primeiroProduto = document.querySelector(".produto")
primeiroProduto.textContent = "Selecionado com querySelector()"
*/

// EXEMPLO 06 — Utilizar querySelectorAll()
// Objetivo: selecionar todos os elementos e alterar o segundo.

/*
const listaProdutos = document.querySelectorAll(".produto")
listaProdutos[1].textContent = "Selecionado com querySelectorAll()"
*/

// EXEMPLO 07 — Utilizar innerHTML
// Objetivo: inserir uma marcacao HTML dentro do elemento.

/*
const resultado = document.getElementById("resultado")
resultado.innerHTML = "<strong>Hello World</strong>"
*/

// EXEMPLO 08 — Alterar o estilo
// Objetivo: mudar a cor do titulo usando style.

/*
const titulo = document.getElementById("titulo")
titulo.style.color = "blue"
*/

// CONCEITOS IMPORTANTES
// textContent trabalha com texto.
// innerHTML interpreta a marcacao HTML informada.
// Colecoes retornadas por alguns seletores usam indice inicial 0.
// Ative um exemplo por vez para comparar os seletores.
