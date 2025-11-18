let MetroEntrada = Number(prompt("Converta metros em centimetros!"))
let condicao = prompt("Deseja converter cm em mm (S)/(N)")
let cm = convertMemCM(metroEntrada)

if(condicao === 's'){
    let mm = convertCMemMM(convertMemCM(cm))
    console.log("mm")
}
else{
    console.log("OK!")
}

function convertMemCM(metro) {
    let cmConvertido = metro * 100
    alert(metro + 'em cm é =' + cmConvertido)
    return cmConvertido
}
function convertCMemMM(cm) {
    let mmConvertido = cm * 10
    console.log("A conversão de centimetros em milimetros foi de:", mmConvertido)
}
