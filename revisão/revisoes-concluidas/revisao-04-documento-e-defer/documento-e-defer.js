// ============================================================
// REVISAO 04 — DOCUMENTO E DEFER
// Conteudo: variaveis, document.title e carregamento de scripts.
// ============================================================

// EXEMPLO 01 — Criar e exibir uma variavel
// Objetivo: guardar uma mensagem e mostra-la no console.

/*
const mensagem = "Estou aprendendo JavaScript"

console.log(mensagem)
*/

// EXEMPLO 02 — Alterar o titulo da pagina
// Objetivo: modificar o texto da tag <title> usando document.title.

/*
document.title = "Revisao 04 — JavaScript"
*/

// EXEMPLO 03 — Consultar o titulo atual
// Objetivo: ler e exibir o titulo atual do documento.

/*
console.log(document.title)
*/

// CONCEITOS IMPORTANTES
// document permite acessar e manipular o documento HTML.
// O atributo defer permite baixar o arquivo JavaScript sem bloquear
// a analise do HTML e executar o script depois que o HTML for analisado.
// Neste arquivo, defer e utilizado na tag <script> do index.html.
