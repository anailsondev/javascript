// AULA 16 FUNÇOES


//EXEMPLO 01
// CRIANDO SUA PRIMEIRA FUNÇÃO

/*function apresentar(){
    console.log("Olá, Estou aprendendo JavaScript.")
}
apresentar()*/

// EXEMPLO 02
// FUNÇÃO COM PARÃMETRO

/*function saudacao(nome){
    console.log(`Olá, ${nome}!`)
}
saudacao("Anailson DJB")
saudacao("Carlos")
saudacao("Ana")*/

// EXEMPLO 03
// SOMANDO COM UMA FUNÇÃO

/*function somar(a,b){
    return a + b


}
let resultado = somar(10,5)
console.log(resultado)*/


// EXEMPLO 04 
// CALCULANDO A MÉDIA

/*function calculaMedia(n1,n2){
    return (n1 + n2) / 2
}

let media = calculaMedia(7,9)

console.log(media)*/


// EXEMPLO 05 
// FUNÇÃO PARA DOBRAR UM NÚMERO

/*function dobrar(numero){
    return numero * 2
}

let resultado = dobrar(8)
console.log(resultado)*/

// EXEMPLO 06
// NÚMERO PAR OU ÍMPAR

/*function verificarPar(numero){
   if (numero % 2 === 0){
     return true
    

   }else{
    return false
   }
}
console.log(verificarPar(8))
console.log(verificarPar(5))*/

// Exemplo 07
// FUNÇOES E EVENTOS

let botao = document.getElementById("button")
let resultado = document.getElementById("resultado")

/*botao.addEventListener("click", function(){
resultado.textContent = "Olá, você clico."
})*/


// Outra forma de função chamada Arrow Function

botao.addEventListener("click", () => {
    resultado.textContent = "Olá, você clicou!"
})