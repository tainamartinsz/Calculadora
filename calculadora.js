// 1° Passo: digita o 1° número;
// 2° Passo: seleciona a operação;
// 3° Passo: digita o 2° número (substitui o 1° número);
// 1° número e operador devem ficar pequenos acima do 2° número;
// 4° Passo: clica no botão de calcular;
// ao clicar em calcular, deve exibir 1° e 2° número com operador pequeno e o resultado grande abaixo.

let inputVisor = document.getElementById("inpVisor");
let botoesNumeros = document.querySelectorAll(".btn-numero");
let botoesOperadores = document.querySelectorAll(".btn-operador");

// percorre todos os botões de números e adiciona um evento de clique a cada um deles
botoesNumeros.forEach(function adicionarNumero(numero) {
    numero.addEventListener("click", function() {
        let valor = numero.textContent; // obtém o valor do botão clicado
        document.getElementById("inpVisor").value += valor; // adiciona o valor ao visor
    })
})  

// percorre todos os botões de operadores e adiciona um evento de clique a cada um deles
botoesOperadores.forEach(function adicionarOperador(operador) {
    operador.addEventListener("click", function() {
        let valor = operador.textContent; // obtém o valor do botão clicado
        document.getElementById("inpVisor").value += valor; // adiciona o valor ao visor
    })
})

function calcular() {
    let operacao = document.getElementById("inpVisor").value;

    if (operacao.includes("+")) {
        let numeros = operacao.split("+");
        let numero1 = Number(numeros[0]);
        let numero2 = Number(numeros[1]);
        let resultado = numero1 + numero2;

        operacao = resultado;
        document.getElementById("inpVisor").value = operacao;
    }

    if (operacao.includes("-")) {
        let numeros = operacao.split("-");
        let numero1 = Number(numeros[0]);
        let numero2 = Number(numeros[1]);
        let resultado = numero1 - numero2;

        operacao = resultado;
        document.getElementById("inpVisor").value = operacao;
    }

    if (operacao.includes("X")) {
        let numeros = operacao.split("X");
        let numero1 = Number(numeros[0]);
        let numero2 = Number(numeros[1]);
        let resultado = numero1 * numero2;

        operacao = resultado;
        document.getElementById("inpVisor").value = operacao;
    }

    if (operacao.includes("÷")) {
        let numeros = operacao.split("÷");
        let numero1 = Number(numeros[0]);
        let numero2 = Number(numeros[1]);
        let resultado = numero1 / numero2;

        operacao = resultado;
        document.getElementById("inpVisor").value = operacao;
    }

    if (operacao.includes("^")) {
        let numeros = operacao.split("^");
        let numero1 = Number(numeros[0]);
        let numero2 = Number(numeros[1]);
        let resultado = Math.pow(numero1, numero2);

        operacao = resultado;
        document.getElementById("inpVisor").value = operacao;
    }
}

function limparNumero() {
    document.getElementById("inpVisor").value = "";
}


