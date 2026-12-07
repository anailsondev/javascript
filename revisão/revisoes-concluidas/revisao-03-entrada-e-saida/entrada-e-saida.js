// ============================================================
// REVISAO 03 — ENTRADA E SAIDA DE DADOS
// Conteudo: alert(), prompt(), confirm() e console.log().
// ============================================================

// EXEMPLO 01 — Exibir uma mensagem
// Objetivo: mostrar uma mensagem de boas-vindas no navegador.

/*
window.alert("Boas-vindas!")
*/

// EXEMPLO 02 — Receber o nome do usuario
// Objetivo: solicitar uma informacao usando prompt().

/*
const nome = window.prompt("Qual e o seu nome?")
window.alert(`Ola, ${nome}!`)
*/

// EXEMPLO 03 — Receber a idade do usuario
// Objetivo: solicitar a idade e mostrar o valor informado.

/*
const idade = window.prompt("Qual e a sua idade?")
window.alert(`Sua idade e ${idade}.`)
*/

// EXEMPLO 04 — Confirmar uma acao
// Objetivo: verificar se o usuario confirmou a pergunta.

/*
const desejaContinuar = window.confirm("Deseja continuar?")
console.log(desejaContinuar)
*/

// EXEMPLO 05 — Exibir mensagem no console
// Objetivo: visualizar uma mensagem no console do navegador ou VS Code.

/*
console.log("Ola, Mundo!")
*/

// Observacao: prompt() retorna texto. Para realizar calculos com
// a resposta, converta o valor usando Number().
