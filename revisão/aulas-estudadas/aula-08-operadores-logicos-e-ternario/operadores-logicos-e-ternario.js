// AULA 08 — Operadores lógicos e operador ternário
// Exemplos: &&, ||, ! e condições compactas.
// ============================================================

// EXEMPLO 01
// Descricao: Usa && para verificar intervalos de idade.

/*let idade = 25
console.log(idade >= 18 && idade <= 60)
console.log(idade >= 30 && idade <= 50)
console.log(idade <= 18 && idade >= 10) */

// EXEMPLO 02
// Descricao: Usa || para testar idade ou autorizacao.

/*let idade = 16
let autorizado = true
console.log(idade >= 18 || autorizado)
console.log(idade > 20 ||  idade < 10)
console.log(idade < 18 || idade > 60)*/

// EXEMPLO 03
// Descricao: Usa ! e !! para inverter valores booleanos.

/*let ativo = true
let bloqueado = false
console.log(!ativo)
console.log(!bloqueado)
console.log(!!bloqueado)*/

// EXEMPLO 04
// Descricao: Usa o ternario para escolher uma mensagem pela idade.

/*let idade = 17
let resultado = idade >= 18 ? "maior de idade" : "menor de idade"
console.log(resultado)*/

// EXEMPLO 05
// Descricao: Combina &&, || e ! nas condicoes de idade e autorizacao.

/*let idade = 17
let autorizado = false
console.log(idade >= 18 && autorizado)
console.log(idade >= 18 || autorizado)
console.log(idade < 18 && !autorizado)*/


// ============================================================
