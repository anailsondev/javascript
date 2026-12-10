// ============================================================
// REVISAO 08 — OPERADORES LOGICOS E TERNARIO
//
// Nesta aula aprendemos:
//
// && (E): as duas condicoes precisam ser verdadeiras.
// || (OU): pelo menos uma condicao precisa ser verdadeira.
// ! (NAO): inverte um valor booleano.
// !!: converte um valor para seu equivalente booleano.
// Ternario: escolhe entre dois resultados conforme uma condicao.
// ============================================================

const idade = Number(window.prompt("Qual e a sua idade?"))
const autorizado = window.confirm("Voce possui autorizacao?")

const maiorDeIdade = idade >= 18
const podeParticipar = maiorDeIdade || autorizado
const dentroDaFaixa = idade >= 18 && idade <= 60

const mensagem = podeParticipar
    ? "Participacao permitida."
    : "Participacao nao permitida."

console.log("Maior de idade:", maiorDeIdade)
console.log("Possui autorizacao:", autorizado)
console.log("Pode participar:", podeParticipar)
console.log("Dentro da faixa de idade:", dentroDaFaixa)
console.log("Nao possui autorizacao:", !autorizado)
console.log("Autorizacao em boolean:", !!autorizado)

window.alert(mensagem)
