// ============================================================
// REVISAO 03 — ENTRADA E SAIDA DE DADOS
//
// Nesta aula aprendemos:
//
// window.alert(): exibe uma mensagem no navegador.
// window.prompt(): solicita uma informacao ao usuario.
// window.confirm(): confirma uma acao e retorna true ou false.
// console.log(): exibe informacoes no console.
// ============================================================

const nome = window.prompt("Qual e o seu nome?")
const cidade = window.prompt("Em qual cidade voce mora?")
const desejaContinuar = window.confirm("Deseja visualizar seus dados?")

if (desejaContinuar) {
    window.alert(`Ola, ${nome}! Voce mora em ${cidade}.`)
    console.log("Nome:", nome)
    console.log("Cidade:", cidade)
    console.log("Confirmacao:", desejaContinuar)
} else {
    window.alert("Voce cancelou a visualizacao dos dados.")
    console.log("Confirmacao:", desejaContinuar)
}
