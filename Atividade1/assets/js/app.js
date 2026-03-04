// Informações do produto - 
let NomeProd = window.prompt("Qual o produto?");
let valorProd = Number(window.prompt("Qual o valor do produto?"));
let percentualProd = Number(window.prompt("Qual o percentual de juros"));
let numParcelas = Number(window.prompt("Vai ser em quantas parcelas?"));
 
// Cálculo - 
let juros = (Number(valorProd)*Number(percentualProd) / 100);
 
let parcelas = ((Number(juros)+Number(valorProd)) / Number(numParcelas));
 
let valorTotalParcelas = parcelas * Number(numParcelas);
 
// Mostrar na Tela - 
window.document.writeln(`Produto ${NomeProd}<br/>`);
window.document.writeln(`Valor ${valorProd}<br/>`);
window.document.writeln(`Juros Totais ${percentualProd}<br/>`);
window.document.writeln(`Parcelas ${numParcelas}<br/>`);
window.document.writeln(`Valor das Parcelas ${parcelas}<br/>`);
window.document.writeln(`Valor totao das parcelas ${valorTotalParcelas}<br/>`);
 