// Variaveis compostas

// EXEMPLO 01
// CRIANDO UM ARRAY
/*let frutas = ["Maçã", "Banana", "Uva", "Laranja", "Morango"];

console.log(frutas);*/

// EXEMPLO 02
// ACESSANDO POSIÇÕES DO ARRAY E LENGTH

/*let frutas = ["Banana", "Uva", "Laranja", "Maçã", "Morango"];

console.log(frutas[0]);
console.log(frutas[frutas.length -1]);*/

// EXEMPLO 03 
// ADICIONANDO ELEMENTOS COM PUSH()

/*let numeros = [10, 20 , 30]

numeros.push(40,50)

console.log(numeros)*/


// EXEMPLO 03
// ORGANIZANDO COM SORT()

/*let valores = [40 , 10, 30, 5, 20]

valores.sort((a,b) => a - b)

console.log(valores)*/


// EXEMPLO 04
// PESQUISANDO COM INDEXOF()

/*let nome = ["Ana", "Carlos", "Maria", "Pedro"]

console.log(nome.indexOf("Maria"))
console.log(nome.indexOf("João"))*/


// EXEMPLO 05
// CALCULANDO SOMA E MÉDIA

/*let nota = [7, 8, 6, 9];
let soma = 0;

for (let i = 0; i < nota.length; i++){
    soma += nota[i];
}
let media = soma / nota.length;

console.log("Soma", soma);
console.log("Média", media);*/

// EXEMPLO 06
// MAIOR E MENOR VALOR

let numeros = [15, 8, 25, 3, 12]
let maior = numeros[0]
let menor = numeros[0]

for (let i = 0; i < numeros.length; i++){


if (numeros [i] > maior){
    maior = numeros[i]
}
if (numeros [i] < menor){
    menor = numeros[i]
    
}
}

console.log("Maior:", maior)
console.log("Menor:", menor)


    