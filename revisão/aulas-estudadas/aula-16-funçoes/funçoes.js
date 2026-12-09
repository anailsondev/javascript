// ============================================================
// AULA 16 — FUNÇÕES
// Conteúdo: criação de funções, parâmetros, return e eventos.
// ============================================================

// EXEMPLO 01 — CRIANDO A PRIMEIRA FUNÇÃO
// Objetivo: criar uma função que exibe uma mensagem.
// Explicação: function declara a função e o nome apresentar()
// permite chamá-la. O código dentro dela só é executado
// quando a função é chamada.

/*
function apresentar() {
    console.log("Olá, estou aprendendo JavaScript.")
}

apresentar()
*/

// EXEMPLO 02 — FUNÇÃO COM PARÂMETRO
// Objetivo: receber um nome e utilizá-lo em uma saudação.
// Explicação: nome é um parâmetro. O valor enviado na chamada
// da função é o argumento.

/*
function saudacao(nome) {
    console.log(`Olá, ${nome}!`)
}

saudacao("Anailson DJB")
saudacao("Carlos")
saudacao("Ana")
*/

// EXEMPLO 03 — SOMANDO COM UMA FUNÇÃO
// Objetivo: receber dois números e retornar a soma.
// Explicação: return devolve o resultado da operação para
// o local em que a função foi chamada.

/*
function somar(a, b) {
    return a + b
}

let resultado = somar(10, 5)
console.log(resultado)
*/

// EXEMPLO 04 — CALCULANDO A MÉDIA
// Objetivo: calcular a média de duas notas.
// Explicação: a função recebe dois parâmetros, soma os valores
// e retorna o resultado dividido por 2.

/*
function calculaMedia(n1, n2) {
    return (n1 + n2) / 2
}

let media = calculaMedia(7, 9)

console.log(media)
*/

// EXEMPLO 05 — DOBRANDO UM NÚMERO
// Objetivo: receber um número e retornar o dobro dele.
// Explicação: a função multiplica o parâmetro por 2
// e entrega o resultado com return.

/*
function dobrar(numero) {
    return numero * 2
}

let resultado = dobrar(8)
console.log(resultado)
*/

// EXEMPLO 06 — VERIFICANDO SE UM NÚMERO É PAR OU ÍMPAR
// Objetivo: verificar se o número recebido é par.
// Explicação: o operador % retorna o resto da divisão.
// Se o resto da divisão por 2 for 0, a função retorna true;
// caso contrário, retorna false.

/*
function verificarPar(numero) {
    if (numero % 2 === 0) {
        return true
    } else {
        return false
    }
}

console.log(verificarPar(8))
console.log(verificarPar(5))
*/

// EXEMPLO 07 — FUNÇÕES E EVENTOS
// Objetivo: executar uma ação quando o botão for clicado.
// Explicação: getElementById() seleciona os elementos do HTML.
// addEventListener() aguarda o evento click. A arrow function
// executa a alteração do texto quando o clique acontece.

let botao = document.getElementById("button")
let resultado = document.getElementById("resultado")

/*
botao.addEventListener("click", function() {
    resultado.textContent = "Olá, você clicou!"
})
*/

// Outra forma: utilizar uma Arrow Function no evento.

botao.addEventListener("click", () => {
    resultado.textContent = "Olá, você clicou!"
})
