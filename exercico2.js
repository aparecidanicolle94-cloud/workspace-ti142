let salarioSemanal // saida - output
let horasTrabalhadas // entrada - input 
let valorPago // entrada - input

valorPago = prompt("INFORME O VALOR PAGO POR HORA ")
alert(valorPago)

horasTrabalhadas = prompt("INFORME HORAS TRABALHADAS")
alert(horasTrabalhadas)

valorPago = parseFloat(valorPago)
horasTrabalhadas = parseFloat(horasTrabalhadas)

salarioSemanal = horasTrabalhadas / valorPago

alert(" o salario semanal e: "+ valorPago ) 

