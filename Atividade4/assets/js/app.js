// Informações do funcionário - 
let nomeFuncionario = window.prompt("Qual o nome do funcionário?");
let salarioAtual = window.prompt("Qual o salário atual?");
let salariocomAumento = window.prompt("Qual o percentual de aumento?");

// Cálculo - 

let valorAumento = (Number(salarioAtual) * Number(salariocomAumento) / 100);

let novoSalario = (Number(salarioAtual) + Number(valorAumento));

// Mostrar na tela - 
window.document.writeln(`Funcionário ${nomeFuncionario}<br/>`);
window.document.writeln(`Salário atual ${salarioAtual}<br/>`);
window.document.writeln(`Percentual de aumento ${salariocomAumento}<br/>`);
window.document.writeln(`Valor do aumento ${valorAumento}<br/>`);
window.document.writeln(`Novo salário ${novoSalario}<br/>`);