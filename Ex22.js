/* Criar uma função para calcular o valor a ser pago de anuidade de uma associação. A função recebe como 
parâmetro um inteiro que representa o mês (1 - janeiro, 2 - fevereiro…) que foi paga e o valor da anuidade. A 
anuidade deve ser paga no mês de janeiro. Por mês, é cobrado 5% de juros (sob o regime de juros 
compostos). O retorno deve ser o valor a ser pago para o respectivo mês escolhido. */

function AnuiAssoci(mes, ValorAnuidade) {
    if (mes === 1) {
        return Number(ValorAnuidade.toFixed(2));
    }
    else if (mes < 1 || mes > 12) {
        return `Mês inserido inválido.`
    }
    else {
        ValorAnuidade = ValorAnuidade * (1.05) ** (mes - 1);
        return Number(ValorAnuidade.toFixed(2));
    }

} console.log(AnuiAssoci(3, 100));