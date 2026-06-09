let distanciaPercorrida // entrada - input
let combustivelEmLitros // enrada - imput
let consumoMedio // saida - output

distanciaPercorrida = prompt(" INFORME A DISTANCIA A SER PERCORRIDA EM KM")

combustivelEmLitros = prompt ("INFORME A QUANATIDADE GASTA DE COMBUSTIVEL EM LITROS")

distanciaPercorrida = parseFloat(distanciaPercorrida)
combustivelEmLitros = parseFloat(combustivelEmLitros)


consumoMedio = distanciaPercorrida / combustivelEmLitros

alert("O consumo medio do veiculo e: " + consumoMedio + "litros")  