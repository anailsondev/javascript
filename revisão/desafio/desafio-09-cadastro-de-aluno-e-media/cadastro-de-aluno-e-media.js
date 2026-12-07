// ============================================================
// DESAFIO 09 — CADASTRO DE ALUNO E MÉDIA
// Conteúdo: evento click, prompt(), conversão e operador ternário.
// ============================================================

// EXEMPLO 01 — Cadastrar aluno e calcular média
// Objetivo: solicitar o nome e duas notas, calcular a média
// e mostrar a situação do aluno na página.

/*
const botao = document.getElementById("cadastrar")
const resultado = document.getElementById("resultado")

botao.addEventListener("click", function () {
    const nome = window.prompt("Qual é o nome do aluno?")

    if (nome === null || nome.trim() === "") {
        resultado.textContent = "Cadastro cancelado ou nome não informado."
        return
    }

    const nota1 = Number(window.prompt("Digite a primeira nota:"))
    const nota2 = Number(window.prompt("Digite a segunda nota:"))

    if (!Number.isFinite(nota1) || !Number.isFinite(nota2)) {
        resultado.textContent = "Informe notas válidas."
        return
    }

    const media = (nota1 + nota2) / 2
    const situacao = media >= 7 ? "Aprovado" : "Reprovado"

    resultado.textContent = `Aluno: ${nome} | Média: ${media.toFixed(1)} | Situação: ${situacao}`
})
*/
