// ============================================================
// REVISAO 07 — OPERADORES
//
// Nesta aula aprendemos:
//
// Aritmeticos: +, -, *, /, ** e %.
// Incremento e decremento: ++ e --.
// Atribuicao: =, +=, -=, *= e /=.
// Relacionais: >, <, >=, <=, === e !==.
// Igualdade: == compara valores com conversao de tipo.
// Igualdade estrita: === compara valor e tipo.
// Precedencia: define a ordem das operacoes.
// ============================================================

const preco = 50
const quantidade = 3
let estoque = 10

const subtotal = preco * quantidade
const desconto = 20
const total = subtotal - desconto

estoque--
estoque += 2

console.log("Subtotal:", subtotal)
console.log("Desconto:", desconto)
console.log("Total:", total)
console.log("Estoque atualizado:", estoque)

console.log("Total maior que 100:", total > 100)
console.log("Estoque disponivel:", estoque > 0)
console.log("Preco igual a 50:", preco === 50)
console.log("Preco diferente de 40:", preco !== 40)

console.log("Igualdade simples:", 50 == "50")
console.log("Igualdade estrita:", 50 === "50")

console.log("Sem parenteses:", 10 + 5 * 2)
console.log("Com parenteses:", (10 + 5) * 2)
console.log("Resto da divisao:", total % 2)
