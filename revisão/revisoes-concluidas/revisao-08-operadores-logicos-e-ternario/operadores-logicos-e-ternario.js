// ============================================================
// REVISAO 08 — OPERADORES LOGICOS E TERNARIO
// Conteudo: && (E), || (OU), ! (NAO) e operador ternario.
// ============================================================

// EXEMPLO 01 — Operadores logicos
// Objetivo: verificar condicoes usando &&, || e !.

/*
const idade = 17
const autorizado = false
const ativo = true
const bloqueado = false

console.log(idade >= 18 && autorizado)
console.log(autorizado || ativo)
console.log(!bloqueado)
*/

// EXEMPLO 02 — Operador ternario
// Objetivo: escolher uma mensagem de acordo com a condicao.

/*
const idade = 17
const autorizado = false

const mensagem = idade >= 18 && autorizado
    ? "Acesso permitido"
    : "Acesso negado"

console.log(mensagem)
*/

// CONCEITOS IMPORTANTES
// && (E): todas as condicoes precisam ser verdadeiras.
// || (OU): pelo menos uma condicao precisa ser verdadeira.
// ! (NAO): inverte o valor booleano.
// Ternario: escolhe um entre dois resultados usando
// a estrutura condicao ? valorSeVerdadeiro : valorSeFalso.
