// Informações do vendedor - 
let vendedor = window.prompt("Qual o nome do vendedor?");
let valorTotalVendido = window.prompt("Qual o valor total vendido?");
let percentualComissao = window.prompt("Qual o percentual da comissão?")
 
// Cálculo - 
 
let valorComissao = (Number (valorTotalVendido) *Number (percentualComissao) /100);
let ValorTotalReceber = (Number (valorTotalVendido) +Number (valorComissao));
 
// Mostrar na Tela - 
window.document.writeln(`Vendedor ${vendedor}<br/>`);
window.document.writeln(`Valor total vendido ${valorTotalVendido}<br/>`);
window.document.writeln(`Percentual de comissão ${percentualComissao}<br/>`);
window.document.writeln(`Valor da comissão ${valorComissao}<br/>`);
window.document.writeln(`Valor total que o vendedor irá receber ${ValorTotalReceber}<br/>`);
 