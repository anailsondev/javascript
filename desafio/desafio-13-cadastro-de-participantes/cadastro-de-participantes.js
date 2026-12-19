// ============================================================
// DESAFIO 13 — CADASTRO DE PARTICIPANTES
// Conteúdo: DOM, eventos, validação, contador e switch.
// ============================================================

// EXEMPLO 01 — Cadastrar participantes
// Objetivo: validar nome e idade, permitir participantes maiores
// de idade e limitar o cadastro às duas vagas indicadas no exercício.

/*
const titulo = document.getElementById("titulo")
const nome = document.getElementById("nome")
const idade = document.getElementById("idade")
const botaoCadastrar = document.getElementById("cadastrar")
const resultado = document.getElementById("resultado")

let contador = 0
const limiteCadastros = 2

botaoCadastrar.addEventListener("click", cadastrar)

function cadastrar() {
    const nomeDigitado = nome.value.trim()
    const idadeConvertida = Number(idade.value)

    if (nomeDigitado === "") {
        resultado.textContent = "Preencha o nome."
        return
    }

    if (!Number.isInteger(idadeConvertida) || idadeConvertida <= 0) {
        resultado.textContent = "Informe uma idade válida."
        return
    }

    if (idadeConvertida < 18) {
        resultado.textContent = "Cadastro não permitido para menores de 18 anos."
        return
    }

    if (contador >= limiteCadastros) {
        resultado.textContent = "Limite de participantes atingido."
        return
    }

    contador++

    switch (contador) {
        case 1:
            resultado.textContent = `${nomeDigitado} foi a primeira pessoa cadastrada.`
            break
        case 2:
            resultado.textContent = `${nomeDigitado} foi a segunda pessoa cadastrada.`
            break
    }
}

titulo.addEventListener("mouseenter", function () {
    titulo.textContent = "Cadastro de participantes"
})
*/
