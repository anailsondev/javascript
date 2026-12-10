// ============================================================
// REVISAO 05 — TIPOS DE DADOS E VARIAVEIS
//
// Nesta aula aprendemos:
//
// string: representa textos.
// number: representa numeros inteiros ou decimais.
// boolean: representa os valores true e false.
// undefined: indica que uma variavel foi declarada sem receber valor.
// null: representa ausencia intencional de valor.
// let: declara uma variavel que pode receber outro valor.
// const: declara uma variavel que nao pode ser reatribuida.
// typeof: permite consultar o tipo de um valor.
// ============================================================

const nome = "Anailson DJB"
const idade = 22
const estudante = true
let curso = "Logica de Programacao"
let observacao
const telefone = null

curso = "Analise e Desenvolvimento de Sistemas"

console.log("Nome:", nome, typeof nome)
console.log("Idade:", idade, typeof idade)
console.log("Estudante:", estudante, typeof estudante)
console.log("Curso:", curso, typeof curso)
console.log("Observacao:", observacao, typeof observacao)
console.log("Telefone:", telefone, typeof telefone)
