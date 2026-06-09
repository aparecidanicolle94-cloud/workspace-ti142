let valorTotal // saida - output
let produtoAdquirido // entrada - input
let preçodeUnidade // entrada - 

produtoAdquirido = prompt("INFOME A QUANTIDADE DE PRODUTO ADQUIRIDP")

preçodeUnidade = prompt("INFOEME O PREÇO DE UNIDADES")

produtoAdquirido = parseFloat(produtoAdquirido)
preçodeUnidade = parseFloat(preçodeUnidade)


valorTotal = produtoAdquirido / preçodeUnidade

alert("o valor total consumido e:" + valorTotal )