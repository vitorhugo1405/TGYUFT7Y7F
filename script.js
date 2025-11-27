/*
const = constante, não se alteram na execução do programa
let = pode: ou não ser alterado durante a execução do programa
var = desuso, variavel global

Tipos de dados:
String = textos
Numbers = numeros, inteiro ou real
Boolean = lógico, verdadeiro ou falso, true or false
Null = nulo ou vazio
Object = obejeto, pode agrupar diveras informações
Array = vetores, 
*/
const nome = "Vitor"
let idade = 23 
let salario = 1500.00
let casado = false
let conjuge = null

const usuario = {
    nome:"Vitor",
    idade: 18,
    casado:false,
    conjuge:null
}

console.log(usuario.nome)

let frutas = ["Maça", "Banana", "Laranja"]

console.log(frutas[1])

let meuArray = [{
    nome:"Lucas",
    idade:18
},
{

    nome:"Bruno",
    idade:18
}
]
console.log(meuArray[1])

let nome1 = prompt("Digite o seu nome:")
document.getElementById('variavel').innerHTML = `Seja bem vindo ${nome1}`

/*
Operadoores +, -, *, /, %
Operadores de Comparação
>Maior que
,Menor que
>=Maior ou igual que
<=Menor ou igual
==Igual a(só compara valor)
*/

let soma = 1+1
console.log(soma)

let sub = 1-1
console.log (sub)

let resto = $ % 2
console.log(resto)

console.log(22>18)
console.log(2<=0)

let a = "22"
let b = 22
console.log(a !=b)

console.log(a===b)
console.log(a==b)

/*
Condicionais
If - Se
ELSE IF - Senao Se
ELSE - Senao
*/

let idade3 = 44

if (idade3 >=60){
    console.log("Idoso")
}else if(idade3 >=18){
    console.log("Adulto")
}else if (idade3>=14){
    console.log("Jovem")
}
else{
    console.log("Criança")
} 