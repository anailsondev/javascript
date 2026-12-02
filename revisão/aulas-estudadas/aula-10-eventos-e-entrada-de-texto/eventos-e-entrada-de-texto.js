// AULA 10 — Eventos: clique, mouse e teclado; entrada de texto
// Exemplos: addEventListener, input, mouseenter, keydown e keyup.
// ============================================================

// EXEMPLO 01
// Descricao: Ao clicar no botao, atualiza a mensagem na pagina.

/*const botao = document.getElementById("botao")
    const mensagem = document.getElementById("mensagem")


    botao.addEventListener("click", function() {
        mensagem.textContent = "Você clicou no botão!"
    })*/

// EXEMPLO 02
// Descricao: Muda a cor do texto quando o mouse entra e sai.

/* const texto = document.getElementById("texto")

        texto.addEventListener("mouseenter", function(){
            texto.style.color = 'blue'
        })

        texto.addEventListener("mouseout", function(){
            texto.style.color = 'black'

        })*/

// EXEMPLO 03
// Descricao: Mostra no resultado o valor digitado no campo.

/*const nome = document.getElementById("tx1")
        const resultado = document.getElementById("resultado")

        nome.addEventListener("input", function(){
            resultado.textContent = nome.value
        })*/

// EXEMPLO 04
// Descricao: Exibe um alerta quando uma tecla e pressionada.

/*const texto = document.getElementById("texto")

            texto.addEventListener("keydown", function(){
                window.alert("Uma tecla foi pressionada!")
            })*/

// EXEMPLO 05
// Descricao: Exibe um alerta quando uma tecla e solta.

/*const texto = document.getElementById("texto")

                texto.addEventListener("keyup", function(){
                    window.alert("Você soltou uma tecla!")
                })*/

// EXEMPLO 06
// Descricao: Mostra o texto digitado; o botao limpa campo e resultado.

/*const nome = document.getElementById("nome") 
     const resultado = document.getElementById("resultado") 

     nome.addEventListener("input", function(){
        resultado.textContent = nome.value
     })

     const botao = document.getElementById("botao")

     botao.addEventListener("click", function(){
         nome.value = ""
     })

     botao.addEventListener("click", function(){
        resultado.textContent ="Seu nome aparecerá aqui."
     })*/


// ============================================================
