let soma = 0
let pares = 0
let impares = 0
let numeros = []

for (let i = 0; i < 5; i++ ) {
    let numero = Number(window.prompt("Digite 5 números?"))

    numeros.push(numero)
}

for (let i = 0; i < 5; i++){
    soma += numeros[i];

    if(numeros[i] % 2 === 0){

        pares++
    }else{

        impares++
    }
}
console.log("Números:", numeros)
console.log("Soma:", soma)
console.log("Par:", pares)
console.log("Impar:", impares)
