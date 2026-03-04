// Informações do produto - 
let nomeProduto = window.prompt("Qual o nome do produto?");
let valorProduto = Number(window.prompt("Qual o valor do produto?"));
let estadoDestino = window.prompt("Qual o estado de destino? (sigla)");

// Cálculo do frete - 
let valorFrete;

if (valorProduto > 500) {

    valorFrete = 0;

} else {
    if (estadoDestino != "SP") {

        valorFrete = (valorProduto * 10 / 100);

    } else {

        valorFrete = 0;
    }
}

let valorTotalCompra = valorProduto + valorFrete;

// Mostrar na tela - 
window.document.writeln(`Produto ${nomeProduto}<br/>`);
window.document.writeln(`Valor do produto ${valorProduto}<br/>`);
window.document.writeln(`Estado de destino ${estadoDestino}<br/>`);
window.document.writeln(`Valor do frete ${valorFrete}<br/>`);
window.document.writeln(`Valor total da compra ${valorTotalCompra}<br/>`);