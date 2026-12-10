// ============================================================
// REVISAO 04 — DOCUMENTO E DEFER
//
// Nesta aula aprendemos:
//
// Variaveis: armazenam informacoes para serem utilizadas no codigo.
// const: declara uma variavel que nao pode receber outra atribuicao.
// document: permite acessar o documento HTML.
// document.title: permite consultar ou modificar o titulo da pagina.
// defer: permite analisar o HTML antes de executar o JavaScript.
// ============================================================

const nome = "Anailson DJB"
const curso = "Analise e Desenvolvimento de Sistemas"
const assunto = "JavaScript"

document.title = "Perfil de estudos — JavaScript"

console.log("Nome:", nome)
console.log("Curso:", curso)
console.log("Assunto estudado:", assunto)
console.log("Titulo da pagina:", document.title)
