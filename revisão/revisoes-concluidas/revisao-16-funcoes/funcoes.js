/* ============================================================
   REVISAO 16 — FUNCOES

   Objetivo: compreender como criar e utilizar funcoes para
   organizar, reutilizar e executar codigos em JavaScript.

   NESTA AULA APRENDEMOS:

   function: palavra utilizada para declarar uma funcao.
   Chamada: executa o bloco de codigo da funcao.
   Parametro: variavel que recebe um valor na funcao.
   Argumento: valor enviado durante a chamada da funcao.
   return: devolve um resultado para quem chamou a funcao.
   Operador %: retorna o resto de uma divisao.
   addEventListener(): aguarda a ocorrencia de um evento.
   Arrow Function: outra maneira de declarar uma funcao.
   ============================================================ */

// EXERCICIO — CALCULADORA DE NOTAS

function saudacao(nome) {
    return `Ola, ${nome}!`
}

function calcularMedia(nota1, nota2) {
    return (nota1 + nota2) / 2
}

function dobrar(numero) {
    return numero * 2
}

function verificarPar(numero) {
    if (numero % 2 === 0) {
        return true
    } else {
        return false
    }
}

function verificarAprovacao(media) {
    if (media >= 7) {
        return "Aprovado"
    } else {
        return "Reprovado"
    }
}

const nome = "Anailson"
const media = calcularMedia(8, 6)

console.log(saudacao(nome))
console.log("Media:", media)
console.log("Situacao:", verificarAprovacao(media))
console.log("Dobro da media:", dobrar(media))
console.log("A media e par?", verificarPar(media))

// EVENTO DE CLIQUE COM ARROW FUNCTION

const botao = document.getElementById("button")
const resultado = document.getElementById("resultado")

botao.addEventListener("click", () => {
    resultado.textContent = `${nome}: ${verificarAprovacao(media)}`
})
