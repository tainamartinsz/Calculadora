// 1° Passo: digita o 1° número;
// 2° Passo: seleciona a operação;
// 3° Passo: digita o 2° número (substitui o 1° número);
// 1° número e operador devem ficar pequenos acima do 2° número;
// 4° Passo: clica no botão de calcular;
// ao clicar em calcular, deve exibir 1° e 2° número com operador pequeno e o resultado grande abaixo.

let executar = document.getElementById("btnCalcular");

let somar = document.getElementById("clcSoma");
let subtrair = document.getElementById("clcSubtracao");
let multiplicar = document.getElementById("clcMultiplicacao");
let dividir = document.getElementById("clcDivisao");
let potenciar = document.getElementById("clcPotencia");

function functionSomar() {
    let exibicao = document.getElementById("inpVisor").value;
    let valor = document.getElementsByClassName("btn-numero");
    let numeros = valor.split("+");
    let resultSoma = 0;

    // para pegar o 1° número [0], para pegar o 2° número [1]
    document.getElementById("exibicao").value = valor;
    resultSoma = Number(numeros[0]) + Number(numeros[1]);
    document.getElementById("exibicao").value = resultSoma;
    executar.addEventListener("click", functionSomar());
}

function limparNumero() {
    document.getElementById("visor").value = "";
}