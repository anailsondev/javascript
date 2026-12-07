// ============================================================
// REVISAO 12 — SWITCH E CONDICOES ANINHADAS
// Conteudo: switch, case, break, default e if dentro de if.
// ============================================================

// EXEMPLO 01 — Switch com dias da semana
// Objetivo: relacionar um numero de 1 a 7 ao dia correspondente.

/*
const dia = 7

switch (dia) {
    case 1:
        console.log("Domingo")
        break
    case 2:
        console.log("Segunda-feira")
        break
    case 3:
        console.log("Terca-feira")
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
        console.log("Sabado")
        break
    default:
        console.log("Dia nao cadastrado")
}
*/

// EXEMPLO 02 — Condicoes aninhadas
// Objetivo: verificar idade e autorizacao em etapas.

/*
const idade = 19
const autorizado = true

if (idade >= 18) {
    if (autorizado === true) {
        console.log("Entrada permitida")
    } else {
        console.log("Precisa de autorizacao")
    }
} else {
    console.log("Entrada negada")
}
*/

// CONCEITOS IMPORTANTES
// switch: recebe o valor que sera analisado.
// case: representa uma possibilidade.
// break: encerra o caso atual.
// default: executa quando nenhum case corresponde ao valor.
// Condicoes aninhadas sao condicoes colocadas dentro de outras,
// permitindo analisar situacoes em etapas.
