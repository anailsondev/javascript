let produto = window.prompt("Consultar produto:")

let quantidade = Number(window.prompt("Quantidade:"))

let consultar = ""

if(quantidade === 0){
    consultar = "Estoque zerado"
}else if (quantidade >= 1 && quantidade <= 5){
    consultar = "Estoque baixo"
}else{
    consultar = "Estoque suficiente"
}

window.alert(`produto: ${produto} ${consultar}`)

