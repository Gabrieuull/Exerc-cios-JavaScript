// Informações do produto - 
let valortotalproduto = window.prompt("Qual é o valor total do produto");
let valorentrada = window.prompt("Qual é o valor da entrada");
let percentualjuros = window.prompt("Qual é o percentual de juros");
let numParcelas = window.prompt("Vai ser em quantas parcelas?");
 
// Cálculo - 
let valorRestante = (Number(valortotalproduto) - Number(valorentrada));
 
let juros = (Number(valorRestante) * Number(percentualjuros) / 100);
 
let valorTotal = (Number(valorRestante) + Number(juros));
 
let parcelas = (Number(valorTotal) / Number(numParcelas));
 
// Mostrar na tela - 
window.document.writeln(`Valor total do produto ${valortotalproduto}<br/>`);
window.document.writeln(`Valor da entrada ${valorentrada}<br/>`);
window.document.writeln(`Valor restante ${valorRestante}<br/>`);
window.document.writeln(`Percentual de juros ${percentualjuros}<br/>`);
window.document.writeln(`Valor total de juros ${juros}<br/>`);
window.document.writeln(`Número de parcelas ${numParcelas}<br/>`);
window.document.writeln(`Valor de cada parcela ${parcelas}<br/>`);