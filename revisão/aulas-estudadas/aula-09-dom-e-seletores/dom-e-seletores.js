// AULA 09 — DOM: selecionar e alterar elementos da página
// Exemplos: texto, estilo, innerHTML e seleção de elementos.
// ============================================================

// EXEMPLO 01
// Descricao: Seleciona o titulo pelo id e altera seu texto.

/*const texto = document.getElementById("titulo");

    texto.textContent = "Estou aprendendo DOM!";*/

// EXEMPLO 02
// Descricao: Seleciona o primeiro elemento .texto e altera seu conteudo.

/*const paragrafo = document.querySelector(".texto");

    paragrafo.textContent = "Aprendendo JavaScript!";*/

// EXEMPLO 03
// Descricao: Seleciona o segundo elemento .texto e altera seu conteudo.

/*const paragrafo = document.querySelectorAll(".texto")[1]

    paragrafo.textContent = "Aprendendo Dom!"*/

// EXEMPLO 04
// Descricao: Seleciona o titulo e altera sua cor para azul.

/*const cor = document.getElementById("titulo")

    cor.style.color = 'blue'*/

// EXEMPLO 05
// Descricao: Insere texto com uma palavra em negrito no titulo.

/*const texto = document.getElementById("titulo")

    texto.innerHTML = "Estou aprendendo <strong>dom</strong>!."*/

// EXEMPLO 06
// Descricao: Altera o titulo, o paragrafo e a cor do titulo.

/*const t = document.getElementById("titulo")
    t.textContent = "Aula 09 concluída!."

    const p = document.querySelector(".texto")
    p.textContent = "Estou aprendendo dom!"
     
    const cor = document.getElementById("titulo")
    cor.style.color = 'blue'*/


// ============================================================
