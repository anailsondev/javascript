// ============================================================
// REVISAO 12 — SWITCH E CONDICOES ANINHADAS
// Conteudo: switch, case, break, default, new Date e getDay.
// ============================================================

// NESTA AULA APRENDEMOS
// switch: compara um valor com diferentes possibilidades.
// case: representa cada possibilidade analisada.
// break: encerra a execucao de um case.
// default: executa quando nenhum case corresponde ao valor.
// Condicoes aninhadas: permitem colocar um if dentro de outro if.
// new Date(): cria um objeto com informacoes de data e horario.
// getDay(): retorna o dia da semana, de 0 (domingo) a 6 (sabado).

// EXERCICIO — Identificar o dia da semana
// Informe um numero de 1 a 7, descubra o dia e classifique-o.

const numero = Number(prompt("Digite um numero de 1 a 7:"))

let dia = ""

switch (numero) {
    case 1:
        dia = "Domingo"
        break
    case 2:
        dia = "Segunda-feira"
        break
    case 3:
        dia = "Terca-feira"
        break
    case 4:
        dia = "Quarta-feira"
        break
    case 5:
        dia = "Quinta-feira"
        break
    case 6:
        dia = "Sexta-feira"
        break
    case 7:
        dia = "Sabado"
        break
    default:
        dia = "Numero invalido"
}

if (numero >= 1 && numero <= 7) {
    console.log("Dia escolhido: " + dia)

    if (numero === 1 || numero === 7) {
        console.log("Classificacao: Fim de semana")
    } else {
        console.log("Classificacao: Dia util")
    }
} else {
    console.log(dia)
}
