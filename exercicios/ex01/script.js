let idade = Number(window.prompt("Qual sua idade?"))

if(idade < 18){
    window.alert("Menor de idade")
}else if(idade >= 18 && idade <= 59){
    window.alert("Adulto")
}else{
    window.alert("Idoso")

}

window.alert(`${idade}`)