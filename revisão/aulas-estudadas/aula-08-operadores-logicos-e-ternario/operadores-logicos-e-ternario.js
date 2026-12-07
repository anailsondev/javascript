// ============================================================
// AULA 08 — OPERADORES LÓGICOS E OPERADOR TERNÁRIO
// Conteúdo: && (E), || (OU), ! (NÃO) e condição ternária.
// ============================================================

// EXEMPLO 01 — Operador lógico &&
// Objetivo: verificar se as duas condições são verdadeiras.

/*
const idade = 25

console.log(idade >= 18 && idade <= 60)
console.log(idade >= 30 && idade <= 50)
*/

// EXEMPLO 02 — Operador lógico ||
// Objetivo: verificar se pelo menos uma condição é verdadeira.

/*
const idade = 16
const autorizado = true

console.log(idade >= 18 || autorizado)
console.log(idade > 20 || idade < 10)
*/

// EXEMPLO 03 — Operador lógico !
// Objetivo: inverter um valor booleano.

/*
const ativo = true
const bloqueado = false

console.log(!ativo)
console.log(!bloqueado)
console.log(!!bloqueado)
*/

// EXEMPLO 04 — Operador ternário
// Objetivo: escolher uma mensagem de acordo com a idade.

/*
const idade = 17
const resultado = idade >= 18 ? "Maior de idade" : "Menor de idade"

console.log(resultado)
*/

// EXEMPLO 05 — Combinar operadores lógicos
// Objetivo: analisar idade e autorização em condições diferentes.

/*
const idade = 17
const autorizado = false

console.log(idade >= 18 && autorizado)
console.log(idade >= 18 || autorizado)
console.log(idade < 18 && !autorizado)
*/
