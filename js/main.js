function goteoMacro (volumen, tiempo, a) {
    return volumen / (tiempo * a);  
}

function redondeoResult (resultado, resultEntero){
    let calculo =  resultado - resultEntero;
    if(calculo >= 0.5){
        let redondeo = resultEntero + 1 
        return redondeo  
    }else{
        return resultEntero;
    }
}

function finalizar(b){
    while(inicio){
        if(b === null){
            break;
        }
    }
}

let volumen;
let tiempo;
let tipoDeGota
let inicio = true;
let seguirCalculando;
let calculo;
let resultado;
let resultEntero;

alert("!Te doy la bien venida!");

while(inicio){

volumen = Number(prompt("Ingresá el volumen (ej 500 ml) de la infusión que deseas administrar.\n(solo números)."));
while(Number(volumen) === 0 ||  Number.isNaN(volumen)){
        if(Number(volumen) === 0){
            alert("No ingresó ningún valor");
            finalizar(volumen);
        }else{
        alert("Error.\nIngresá solamente números");
    }
    volumen = Number(prompt("Ingresá el volumen (ej 500 ml) de la infusión que deseas administrar.\n(solo números)."));
}

tiempo = Number(prompt("Ingresá el tiempo en horas en que se debe administrar.\n (solo numeros)."));
while(Number(tiempo) === 0 || Number.isNaN(tiempo)){
    if(Number(tiempo) === 0){
        alert("No ingresó ningún valor");
        finalizar(tiempo);
    }else{
        alert("Error.\nIngresá solamente números");
    }
    tiempo = Number(prompt("Ingresá el tiempo en horas en que se debe administrar.\n (solo numeros)."));
}

tipoDeGota = Number(prompt("¿Qué tipo de guia de suero deseas calcular? (Solo números).\n\n 1 Macrogoteo.\n 2 Microgoteo.\n "));
while(Number(tipoDeGota) === 0 || Number.isNaN(tipoDeGota)){
    if(Number(tipoDeGota) === 0){
        alert("No ingresó ningún valor");
        finalizar(tipoDeGota);
    }else{
        alert("Error.\nIngresá solamente números");
    }
    
tipoDeGota = Number(prompt("¿Qué tipo de guia de suero deseas calcular? (Solo números).\n\n 1 Macrogoteo.\n 2 Microgoteo.\n "));
}


switch(tipoDeGota){
    case 1:
        resultado = goteoMacro(volumen, tiempo, 3);

        resultEntero = parseInt(resultado);

        calculo = redondeoResult(resultado, resultEntero);
        alert("La velocidad de infusión en macrogotas es de " + calculo + " gotas/min.");

        seguirCalculando = parseInt(prompt("Deseas calcular otra guia de Suero? \n\n - Ingrese 1 si desea continuar. \n - Cualquier caracter para finalizar."));

        if(seguirCalculando == 1 ){
            inicio = true;
        }else if(Number.isNaN(seguirCalculando)){
            alert("Finalizado");
            inicio = false;
        }
        break
    case 2:
        resultado = goteoMacro(volumen, tiempo, 1);
        console.log(resultado);

        resultEntero = parseInt(resultado);
        console.log(resultEntero);

        calculo = redondeoResult(resultado, resultEntero);
        alert("La velocidad de infusión en microgotas es de " + calculo + " gotas/min.");

        seguirCalculando = parseInt(prompt("Deseas calcular otra guia de Suero?\n\n - Ingrese 1 si desea continuar. \n - Cualquier caracter para finalizar."));

        if(seguirCalculando == 1 ){
            inicio = true;
        }else if(Number.isNaN(seguirCalculando)){
            alert("Finalizado");
            inicio = false;
        }
        break
    default:
        inicio = false;
}
}
