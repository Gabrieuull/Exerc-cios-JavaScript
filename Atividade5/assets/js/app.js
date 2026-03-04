// Informações do cliente - 
let nomeCliente = window.prompt("Qual o nome do cliente?");
let valorEmprestimo = window.prompt("Qual o valor do empréstimo?");
let percentualJuros = window.prompt("Qual o percentual de juros?");
let numeroParcelas = window.prompt("Qual o número de parcelas?");

// Vlidar - 
if (Number(numeroParcelas) > 24) {

    window.document.writeln("Número de parcelas inválido. O máximo permitido é 24 parcelas.<br/>");

} else {

    // Cálculo - 
    let valorJuros = (Number(valorEmprestimo) * Number(percentualJuros) / 100);

    let valorTotal = (Number(valorEmprestimo) + Number(valorJuros));

    let valorParcela = (Number(valorTotal) / Number(numeroParcelas));

    // Mostrar na Tela
    window.document.writeln(`Cliente ${nomeCliente}<br/>`);
    window.document.writeln(`Valor do empréstimo ${valorEmprestimo}<br/>`);
    window.document.writeln(`Percentual de juros ${percentualJuros}<br/>`);
    window.document.writeln(`Valor total com juros ${valorTotal}<br/>`);
    window.document.writeln(`Número de parcelas ${numeroParcelas}<br/>`);
    window.document.writeln(`Valor de cada parcela ${valorParcela}<br/>`);
}