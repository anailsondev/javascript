let produto = Number(window.prompt("Valor do produto:"))
let quantidade = Number(window.prompt("Quantidade:"))
let pagamento = Number(window.prompt("Escolha a forma de pagamento: 1-Dinheiro 2-Cartão 3-Pix"))

let descontodinheiro = 10
let descontopix = 5

let desconto = 0
let valorfinal = 0

let totalcompra = produto * quantidade

if(pagamento === 1 ){
    desconto = totalcompra *(descontodinheiro / 100)

}else if(pagamento === 2){

}else if(pagamento === 3){
    desconto = totalcompra * (descontopix /100)

}else{
    window.alert("Forma de pagamento inválida")
}

valorfinal = totalcompra - desconto

    window.alert(`Valor original: ${totalcompra} Desconto: ${desconto} Valor a pagar: ${valorfinal}`)
