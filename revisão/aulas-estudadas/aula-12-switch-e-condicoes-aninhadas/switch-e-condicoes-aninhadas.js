// ============================================================
// AULA 12 — SWITCH E CONDIÇÕES ANINHADAS
// Conteúdo: switch, case, break, default e if dentro de if.
// ============================================================

// EXEMPLO 01 — Condições aninhadas
// Objetivo: verificar a idade em etapas, usando um if dentro de outro.

/*
const idade = 20

if (idade < 18) {
    console.log("Menor de idade")
} else {
    if (idade < 21) {
        console.log("Jovem adulto")
    } else {
        console.log("Adulto")
    }
}
*/

// EXEMPLO 02 — Switch com o número do dia
// Objetivo: relacionar um número de 1 a 7 ao dia da semana.

/*
const dia = 3

switch (dia) {
    case 1:
        console.log("Domingo")
        break
    case 2:
        console.log("Segunda-feira")
        break
    case 3:
        console.log("Terça-feira")
        break
    case 4:
        console.log("Quarta-feira")
        break
    case 5:
        console.log("Quinta-feira")
        break
    case 6:
        console.log("Sexta-feira")
        break
    case 7:
        console.log("Sábado")
        break
    default:
        console.log("Dia inválido")
}
*/

// EXEMPLO 03 — Descobrir o dia atual
// Objetivo: utilizar getDay(), que retorna valores de 0 (domingo) a 6 (sábado).

/*
const hoje = new Date()
const diaAtual = hoje.getDay()

switch (diaAtual) {
    case 0:
        console.log("Domingo")
        break
    case 1:
        console.log("Segunda-feira")
        break
    case 2:
        console.log("Terça-feira")
        break
    case 3:
        console.log("Quarta-feira")
        break
    case 4:
        console.log("Quinta-feira")
        break
    case 5:
        console.log("Sexta-feira")
        break
    case 6:
        console.log("Sábado")
        break
    default:
        console.log("Dia inválido")
}
*/
