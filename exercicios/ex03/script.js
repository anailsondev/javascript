let quilometros = Number(window.prompt("Quantos quilômetros?"))
let consumo = Number(window.prompt("Quanto é o consumo por KM?"))
let preco = Number(window.prompt("Quanto é o preço da gasolina?"))

let litros = quilometros / consumo
let total = litros * preco

window.alert(`Litros: ${litros} Custo: ${total}`)
