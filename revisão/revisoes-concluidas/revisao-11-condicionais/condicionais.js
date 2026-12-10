// ============================================================
// REVISAO 11 — CONDICIONAIS
// Conteudo: if, else if e else.
// ============================================================

// NESTA AULA APRENDEMOS
// if: executa um bloco quando a condicao e verdadeira.
// else if: permite testar uma nova condicao.
// else: executa quando nenhuma das condicoes anteriores e verdadeira.

// EXERCICIO — Situacao do estudante
// Receba o nome e a nota de um estudante e informe sua situacao.

const nome = prompt("Digite o nome do estudante:")
const nota = Number(prompt("Digite a nota do estudante:"))

console.log("Estudante: " + nome)
console.log("Nota: " + nota)

if (nota >= 9) {
    console.log("Situacao: Excelente")
} else if (nota >= 7) {
    console.log("Situacao: Aprovado")
} else if (nota >= 5) {
    console.log("Situacao: Recuperacao")
} else {
    console.log("Situacao: Reprovado")
}
